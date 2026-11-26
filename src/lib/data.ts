import fs from 'node:fs/promises';
import path from 'node:path';
import dns from 'node:dns';
import { createAdminClient } from '@/lib/supabase/admin';
import { balanceQuestionsByTag, normalizeTagSlug } from '@/lib/question-bank/tags';
import {
  CategorySchema,
  BookSchema,
  CurrentAffairsSchema,
  AttemptSchema,
  normalizeRawQuestion,
  type Category,
  type Book,
  type CurrentAffairs,
  type Attempt,
  type Question,
  type RawChapterQuestion,
} from './schema';

try {
  if (dns && typeof dns.setDefaultResultOrder === 'function') {
    dns.setDefaultResultOrder('ipv4first');
  }
} catch {
  // Ignore in restricted environments
}

const DATA_DIR = path.join(process.cwd(), 'public', 'data');

/**
 * Safely decodes and normalizes file paths to prevent URL-encoded "%2F" ENOENT issues
 */
export function normalizeDataPath(filePath: string): string {
  let clean = filePath;
  try {
    while (clean.includes('%')) {
      const decoded = decodeURIComponent(clean);
      if (decoded === clean) break;
      clean = decoded;
    }
  } catch {
    // fallback if malformed URI component
  }
  return clean.replace(/%2F/gi, '/');
}

export async function readJsonFile<T>(filePath: string): Promise<T> {
  const normalized = normalizeDataPath(filePath);
  const fullPath = path.isAbsolute(normalized) ? normalized : path.join(DATA_DIR, normalized);
  const content = await fs.readFile(fullPath, 'utf-8');
  return JSON.parse(content) as T;
}

/**
 * Fetch all categories
 */
export async function getCategories(): Promise<Category[]> {
  const raw = await readJsonFile<unknown[]>('categories.json');
  return CategorySchema.array().parse(raw);
}

/**
 * Fetch all textbooks / reference works
 */
export async function getBooks(): Promise<Book[]> {
  const raw = await readJsonFile<unknown[]>('books.json');
  return BookSchema.array().parse(raw);
}

/**
 * Fetch a book by ID
 */
export async function getBookById(id: string): Promise<Book | null> {
  const books = await getBooks();
  const targetId = id === 'rs-aggarwal-quant' ? 'quantitative-aptitude' : id;
  return (
    books.find(
      (b) =>
        b.id === targetId ||
        (targetId === 'quantitative-aptitude' && b.id === 'rs-aggarwal-quant')
    ) || null
  );
}

/**
 * Aliases for Curricular Lessons
 */
export const getLessons = getBooks;
export const getLessonById = getBookById;

/**
 * Fetch questions from a specific chapter file (e.g. "rs_agrawal/simplification.json")
 */
export async function getChapterQuestions(file: string): Promise<Question[]> {
  try {
    const raw = await readJsonFile<Record<string, unknown>>(file);
    let questionsRaw: RawChapterQuestion[] = [];

    if (Array.isArray(raw.questions)) {
      questionsRaw = raw.questions as RawChapterQuestion[];
    } else if (
      raw.exercise &&
      typeof raw.exercise === 'object' &&
      Array.isArray((raw.exercise as Record<string, unknown>).questions)
    ) {
      questionsRaw = (raw.exercise as Record<string, unknown>).questions as RawChapterQuestion[];
    } else if (Array.isArray(raw.practice_questions)) {
      questionsRaw = raw.practice_questions as RawChapterQuestion[];
    } else if (Array.isArray(raw)) {
      questionsRaw = raw as unknown as RawChapterQuestion[];
    }

    const category =
      (raw.book as string) || (file.includes('arun_sharma') ? 'logical' : 'quantitative');
    const topic = (raw.chapter as string) || (raw.title as string) || 'Aptitude Practice';

    return questionsRaw.map((q) => normalizeRawQuestion(q, category, topic));
  } catch {
    return [];
  }
}

/**
 * Fetch standard questions from questions.json
 */
export async function getQuestions(categoryFilter?: string): Promise<Question[]> {
  try {
    const raw = await readJsonFile<Record<string, unknown>[]>('questions.json');
    let questions = raw.map((q) =>
      normalizeRawQuestion(
        q as unknown as RawChapterQuestion,
        (q.category as string) || 'quantitative',
        (q.topic as string) || 'General'
      )
    );

    if (categoryFilter && categoryFilter.toLowerCase() !== 'all') {
      questions = questions.filter(
        (q) => q.category.toLowerCase() === categoryFilter.toLowerCase()
      );
    }

    return questions;
  } catch {
    return [];
  }
}

/**
 * Fetch Current Affairs articles
 */
export async function getCurrentAffairs(): Promise<CurrentAffairs> {
  const raw = await readJsonFile<unknown>('dailyCurrentAffairs.json');
  return CurrentAffairsSchema.parse(raw);
}

/**
 * Fetch past attempts
 */
export async function getAttempts(): Promise<Attempt[]> {
  try {
    const raw = await readJsonFile<unknown[]>('attempts.json');
    return AttemptSchema.array().parse(raw);
  } catch {
    return [];
  }
}

/**
 * Fisher-Yates array shuffle for true randomized question delivery
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = temp;
  }
  return arr;
}

export const LEGACY_PATH_MAP: Record<string, string> = {
  numbersystem: 'number-system',
  hcf_lcm: 'hcf-lcm',
  decimal_fraction: 'decimal-fractions',
  square_roots_cube_roots: 'square-roots-cube-roots',
  problems_on_numbers: 'problems-on-numbers',
  problems_on_ages: 'problems-on-ages',
  surds_and_indices: 'surds-and-indices',
  profit_and_loss: 'profit-and-loss',
  ratio_and_proportion: 'ratio-and-proportion',
  chain_rule: 'chain-rule',
  pipes_and_cisterns: 'pipes-and-cisterns',
  time_and_work: 'time-and-work',
  time_and_distance: 'time-and-distance',
  boats_and_streams: 'boats-and-streams',
  problems_on_trains: 'problems-on-trains',
  races_and_games_of_skill: 'races-and-games-of-skill',
  races_and_games_of_skill_ch26: 'races-and-games-advanced',
  calendar_ch27: 'calendar-advanced',
  clocks_ch28: 'clocks-advanced',
  stocks_and_shares: 'stocks-and-shares',
  permutations_and_combinations: 'permutations-and-combinations',
  true_discount: 'true-discount',
  bankers_discount: 'bankers-discount',
  heights_and_distances: 'heights-and-distances',
  odd_man_out_and_series: 'odd-man-out-and-series',
  volume_and_surface_areas: 'volume-and-surface-areas',
  blood_relations: 'blood-relations',
};

export const SLUG_TO_TOPIC_NAMES: Record<string, string[]> = {
  'number-system': ['Number System'],
  numbersystem: ['Number System'],
  'hcf-lcm': ['H.C.F. and L.C.M. of Numbers'],
  'decimal-fractions': ['Decimal Fractions'],
  'decimal-fraction': ['Decimal Fractions'],
  simplification: ['Simplification', 'Logarithm simplification'],
  'square-roots-cube-roots': ['Square Roots and Cube Roots'],
  average: ['Average', 'Averages'],
  'problems-on-numbers': ['Digits and numbers', 'Algebraic number problems'],
  'problems-on-ages': ['Problems on Ages', 'Age-based algebraic equations'],
  'surds-and-indices': ['Surds', 'Laws of indices', 'Laws of surds'],
  logarithms: ['Common logarithms', 'Logarithm simplification'],
  percentage: ['Percentages', 'Basic Percentage Conversion', 'Percentage Calculations'],
  'profit-and-loss': ['Profit & Loss', 'Profit and Loss', 'Basic Profit and Loss'],
  'ratio-and-proportion': ['Ratio & Proportion', 'Basic Ratio Concepts'],
  partnership: ['Compound Partnership', 'Multi-year Partnership'],
  'chain-rule': ['Compound Chain Rule (Packets & Weight)', 'Chain Rule Riddle'],
  'pipes-and-cisterns': ['Pipes and Cisterns'],
  'time-and-work': ['Time & Work', 'Work Rate and Remaining Time'],
  'time-and-distance': ['Time and Distance', 'Speed & Distance', 'Speed Time Distance'],
  'boats-and-streams': ['Boats and Streams'],
  'problems-on-trains': ['Problems on Trains'],
  'races-and-games-of-skill': ['Races and Games of Skill'],
  'races-and-games-advanced': ['Races and Games of Skill'],
  calendar: ['Calendar', 'Calendars'],
  'calendar-advanced': ['Calendar', 'Calendars'],
  clocks: ['Clocks'],
  'clocks-advanced': ['Clocks'],
  area: ['Area'],
  'volume-and-surface-areas': ['Volume and Surface Areas'],
  'stocks-and-shares': ['Stocks and Shares'],
  'permutations-and-combinations': ['Permutations & Combinations', 'Permutation and Combination'],
  probability: ['Probability'],
  'true-discount': ['True Discount'],
  'bankers-discount': ["Banker's Discount"],
  'heights-and-distances': ['Heights and Distances'],
  'odd-man-out-and-series': ['Odd Man Out and Series'],
  'blood-relations': ['Blood Relations'],
};

export const SLUG_TO_LOCAL_FILE: Record<string, string> = {
  'number-system': 'rs_agrawal/numbersystem.json',
  'hcf-lcm': 'rs_agrawal/hcf_lcm.json',
  'decimal-fractions': 'rs_agrawal/decimal_fraction.json',
  simplification: 'rs_agrawal/simplification.json',
  'square-roots-cube-roots': 'rs_agrawal/square_roots_cube_roots.json',
  average: 'rs_agrawal/average.json',
  'problems-on-numbers': 'rs_agrawal/problems_on_numbers.json',
  'problems-on-ages': 'rs_agrawal/problems_on_ages.json',
  'surds-and-indices': 'rs_agrawal/surds_and_indices.json',
  logarithms: 'rs_agrawal/logarithms.json',
  percentage: 'rs_agrawal/percentage.json',
  'profit-and-loss': 'rs_agrawal/profit_and_loss.json',
  'ratio-and-proportion': 'rs_agrawal/ratio_and_proportion.json',
  partnership: 'rs_agrawal/partnership.json',
  'chain-rule': 'rs_agrawal/chain_rule.json',
  'pipes-and-cisterns': 'rs_agrawal/pipes_and_cisterns.json',
  'time-and-work': 'rs_agrawal/time_and_work.json',
  'time-and-distance': 'rs_agrawal/time_and_distance.json',
  'boats-and-streams': 'rs_agrawal/boats_and_streams.json',
  'problems-on-trains': 'rs_agrawal/problems_on_trains.json',
  'races-and-games-of-skill': 'rs_agrawal/races_and_games_of_skill.json',
  'races-and-games-advanced': 'rs_agrawal/races_and_games_of_skill_ch26.json',
  calendar: 'rs_agrawal/calendar.json',
  'calendar-advanced': 'rs_agrawal/calendar_ch27.json',
  clocks: 'rs_agrawal/clocks.json',
  'clocks-advanced': 'rs_agrawal/clocks_ch28.json',
  area: 'rs_agrawal/area.json',
  'volume-and-surface-areas': 'rs_agrawal/volume_and_surface_areas.json',
  'stocks-and-shares': 'rs_agrawal/stocks_and_shares.json',
  'permutations-and-combinations': 'rs_agrawal/permutations_and_combinations.json',
  probability: 'rs_agrawal/probability.json',
  'true-discount': 'rs_agrawal/true_discount.json',
  'bankers-discount': 'rs_agrawal/bankers_discount.json',
  'heights-and-distances': 'rs_agrawal/heights_and_distances.json',
  'odd-man-out-and-series': 'rs_agrawal/odd_man_out_and_series.json',
  'blood-relations': 'arun_sharma/blood_relations.json',
};

/**
 * Resolves any input (legacy path, dirty URL, or slug) into a clean canonical slug.
 */
export function resolveCleanSlug(input: string): string {
  const s = normalizeDataPath(input)
    .toLowerCase()
    .replace(/^(rs_agrawal|arun_sharma)\//, '')
    .replace(/\.json$/, '')
    .replace(/^ch-/, '');
  const mapped = LEGACY_PATH_MAP[s];
  if (mapped) return mapped;
  return s.replace(/_/g, '-');
}

function hasSupabaseConnection(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
    key &&
    !url.includes('placeholder-project') &&
    key !== 'placeholder-anon-key'
  );
}

/**
 * Directly queries questions from the live Supabase PostgreSQL database.
 * Supports topic/subject queries as well as equal-tag-basis and PYQ filtering.
 */
export async function getExamSessionQuestionsFromDb(
  categoryOrChapter: string,
  limit = 25,
  difficultyFilter?: string,
  options?: { tags?: string[]; pyqOnly?: boolean }
): Promise<Question[]> {
  if (!hasSupabaseConnection()) return [];

  try {
    const supabase = createAdminClient();
    const cleanKey = resolveCleanSlug(categoryOrChapter);
    const requestedTags = Array.from(
      new Set((options?.tags || []).map((t) => normalizeTagSlug(t)).filter(Boolean))
    );

    let tagMatchedIds: string[] | null = null;
    if (requestedTags.length > 0) {
      const { data: tagRows } = await supabase
        .from('question_tags')
        .select('id')
        .in('slug', requestedTags);

      const tagIds = (tagRows || []).map((t) => t.id);
      if (tagIds.length === 0) {
        return [];
      }

      const { data: mapRows } = await supabase
        .from('question_tag_mapping')
        .select('question_id')
        .in('tag_id', tagIds)
        .limit(500);

      tagMatchedIds = Array.from(new Set((mapRows || []).map((m) => m.question_id)));
      if (tagMatchedIds.length === 0) {
        return [];
      }
    }

    const subjectMap: Record<string, string> = {
      quantitative: 'quantitative',
      'quantitative-aptitude': 'quantitative',
      quant: 'quantitative',
      logical: 'logical',
      'logical-reasoning': 'logical',
      reasoning: 'logical',
      verbal: 'verbal',
      'verbal-ability': 'verbal',
      di: 'di',
      'data-interpretation': 'di',
      technical: 'technical',
      'cs-tech': 'technical',
    };

    const targetSubject = subjectMap[cleanKey];
    let query = supabase
      .from('questions')
      .select(`
        id,
        question_text,
        difficulty,
        is_pyq,
        topic_id,
        topics!inner (
          id,
          name,
          subjects!inner (
            id,
            name,
            slug
          )
        ),
        question_options (id, option_text, option_order),
        question_answers (correct_option_id),
        question_explanations (explanation, solution),
        question_tag_mapping (
          question_tags (id, name, slug)
        )
      `)
      .eq('status', 'published');

    if (options?.pyqOnly || cleanKey === 'pyq') {
      query = query.eq('is_pyq', true);
    }

    if (tagMatchedIds) {
      query = query.in('id', tagMatchedIds.slice(0, 400));
    } else if (targetSubject) {
      query = query.eq('topics.subjects.slug', targetSubject);
    } else if (cleanKey === 'mixed' || cleanKey === 'all' || cleanKey === 'tag-practice' || cleanKey === 'pyq') {
      // Query questions across entire database (optionally filtered by tags or pyq)
    } else {
      const topicNames = SLUG_TO_TOPIC_NAMES[cleanKey];
      if (topicNames && topicNames.length > 0) {
        query = query.in('topics.name', topicNames);
      } else {
        const words = cleanKey.replace(/-/g, ' ').split(/\s+/).filter((w) => w.length > 2);
        if (words.length > 0) {
          query = query.ilike('topics.name', `%${words[0]}%`);
        }
      }
    }

    if (difficultyFilter && difficultyFilter.toLowerCase() !== 'all') {
      query = query.eq('difficulty', difficultyFilter.toLowerCase());
    }

    // Fetch a pool to enable equal-tag balancing and randomized shuffling
    const fetchLimit = Math.min(Math.max(limit * 4, 80), 300);
    const { data: rows, error } = await query.limit(fetchLimit);

    if (error || !rows || rows.length === 0) {
      return [];
    }

    type TransformedWithTags = Question & { tags?: Array<{ slug: string }> };

    const transformed: TransformedWithTags[] = (rows as unknown as Array<Record<string, unknown>>).map((q) => {
      const rawOptions = (q['question_options'] as Array<{ id: string; option_text: string; option_order: number }>) || [];
      const sortedOptions = [...rawOptions].sort((a, b) => a.option_order - b.option_order);
      const rawAnswers = (q['question_answers'] as Array<{ correct_option_id: string }>) || [];
      const correctId = rawAnswers[0]?.correct_option_id;
      let correctIdx = sortedOptions.findIndex((o) => o.id === correctId);
      if (correctIdx < 0) correctIdx = 0;

      const expRaw = q['question_explanations'];
      const expObj = (Array.isArray(expRaw) ? expRaw[0] : expRaw) as { explanation?: string; solution?: string } | null;

      const topicObj = q['topics'] as { name: string; subjects?: { name: string; slug: string } } | null;
      const categoryName = topicObj?.subjects?.name || 'Quantitative Aptitude';
      const topicName = topicObj?.name || 'General Aptitude';

      const diffRaw = (q['difficulty'] as string) || 'Medium';
      const difficulty = (diffRaw.charAt(0).toUpperCase() + diffRaw.slice(1).toLowerCase()) as 'Easy' | 'Medium' | 'Hard';

      const rawTagMappings = (q['question_tag_mapping'] as Array<{ question_tags?: { slug: string } | null }>) || [];
      const qTags = rawTagMappings
        .map((m) => m.question_tags)
        .filter((t): t is { slug: string } => Boolean(t));

      return {
        id: q['id'] as string,
        category: categoryName,
        topic: topicName,
        difficulty: ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium',
        question: q['question_text'] as string,
        options: sortedOptions.length > 0 ? sortedOptions.map((o) => o.option_text) : ['Option 1', 'Option 2'],
        correctOption: correctIdx,
        explanation: expObj?.explanation || expObj?.solution || undefined,
        source: topicName,
        tags: qTags,
      };
    });

    if (requestedTags.length > 1) {
      return balanceQuestionsByTag(transformed, requestedTags, limit).map(({ tags: _t, ...rest }) => {
        void _t;
        return rest;
      });
    }

    return transformed.map(({ tags: _t, ...rest }) => {
      void _t;
      return rest;
    });
  } catch {
    return [];
  }
}

/**
 * Aggregate and randomly select questions for an exam or practice session.
 * Prioritizes live Supabase PostgreSQL database, with seamless local file fallback.
 */
export async function getExamSessionQuestions(
  categoryOrChapter: string,
  limit = 25,
  difficultyFilter?: string,
  options?: { tags?: string[]; pyqOnly?: boolean }
): Promise<Question[]> {
  // 1. Fetch from live Supabase PostgreSQL database
  try {
    const dbQuestions = await getExamSessionQuestionsFromDb(
      categoryOrChapter,
      limit,
      difficultyFilter,
      options
    );
    if (dbQuestions && dbQuestions.length > 0) {
      if (options?.tags && options.tags.length > 1) {
        return dbQuestions.slice(0, limit);
      }
      const shuffled = shuffleArray(dbQuestions);
      return shuffled.slice(0, limit);
    }
  } catch {
    // Fall through to local fallback
  }

  // 2. Resilient fallback to local static JSON if offline or DB query returns empty
  const normalized = normalizeDataPath(categoryOrChapter);
  const cleanSlug = resolveCleanSlug(normalized);
  let questions: Question[] = [];

  const localFile = SLUG_TO_LOCAL_FILE[cleanSlug] || (normalized.endsWith('.json') ? normalized : undefined);

  if (localFile) {
    questions = await getChapterQuestions(localFile);
  } else if (
    cleanSlug === 'quantitative' ||
    cleanSlug === 'quantitative-aptitude' ||
    cleanSlug === 'rs-aggarwal-quant'
  ) {
    const [baseQuestions, pQuestions, plQuestions, twQuestions, rpQuestions, avgQuestions] =
      await Promise.all([
        getQuestions('quantitative'),
        getChapterQuestions('rs_agrawal/percentage.json'),
        getChapterQuestions('rs_agrawal/profit_and_loss.json'),
        getChapterQuestions('rs_agrawal/time_and_work.json'),
        getChapterQuestions('rs_agrawal/ratio_and_proportion.json'),
        getChapterQuestions('rs_agrawal/average.json'),
      ]);
    questions = [
      ...baseQuestions,
      ...pQuestions,
      ...plQuestions,
      ...twQuestions,
      ...rpQuestions,
      ...avgQuestions,
    ];
  } else if (
    cleanSlug === 'logical' ||
    cleanSlug === 'reasoning' ||
    cleanSlug === 'arun-sharma-lr'
  ) {
    const [baseQuestions, lrQuestions] = await Promise.all([
      getQuestions('logical'),
      getChapterQuestions('arun_sharma/blood_relations.json'),
    ]);
    questions = [...baseQuestions, ...lrQuestions];
  } else if (cleanSlug === 'mixed' || cleanSlug === 'all') {
    const [allQuestions, pQuestions, lrQuestions] = await Promise.all([
      getQuestions(),
      getChapterQuestions('rs_agrawal/percentage.json'),
      getChapterQuestions('arun_sharma/blood_relations.json'),
    ]);
    questions = [...allQuestions, ...pQuestions, ...lrQuestions];
  } else {
    questions = await getQuestions(cleanSlug);
    if (questions.length === 0) {
      questions = await getChapterQuestions('rs_agrawal/average.json');
    }
  }

  // Filter by difficulty if specified
  if (difficultyFilter && difficultyFilter.toLowerCase() !== 'all') {
    const filtered = questions.filter(
      (q) => q.difficulty?.toLowerCase() === difficultyFilter.toLowerCase()
    );
    if (filtered.length > 0) {
      questions = filtered;
    }
  }

  // Shuffle questions randomly using Fisher-Yates
  const shuffled = shuffleArray(questions);
  return shuffled.slice(0, limit);
}

