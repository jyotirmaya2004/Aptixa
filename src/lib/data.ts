import fs from 'node:fs/promises';
import path from 'node:path';
import dns from 'node:dns';
import { getQuestions as getQuestionBankQuestions } from '@/lib/question-bank/service';
import { balanceQuestionsByTag, normalizeTagSlug } from '@/lib/question-bank/tags';
import { getPlacementQuizQuestions } from '@/lib/placement/service';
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

/**
 * Queries questions from the local JSON question bank (`data/question_bank.json`).
 * Supports topic/subject queries as well as equal-tag-basis and PYQ filtering.
 */
export async function getExamSessionQuestionsFromJsonBank(
  categoryOrChapter: string,
  limit = 25,
  difficultyFilter?: string,
  options?: { tags?: string[]; pyqOnly?: boolean }
): Promise<Question[]> {
  try {
    const cleanKey = resolveCleanSlug(categoryOrChapter);
    const requestedTags = Array.from(
      new Set((options?.tags || []).map((t) => normalizeTagSlug(t)).filter(Boolean))
    );

    const { questions: bankQuestions } = await getQuestionBankQuestions({
      status: 'published',
      is_pyq: options?.pyqOnly || cleanKey === 'pyq' ? true : undefined,
      tags: requestedTags.length > 0 ? requestedTags : undefined,
      difficulty:
        difficultyFilter && difficultyFilter.toLowerCase() !== 'all'
          ? (difficultyFilter.toLowerCase() as 'easy' | 'medium' | 'hard')
          : undefined,
      limit: Math.min(Math.max(limit * 4, 80), 300),
    });

    if (!bankQuestions || bankQuestions.length === 0) {
      return [];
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

    const filtered = bankQuestions.filter((q) => {
      if (requestedTags.length > 0 || cleanKey === 'mixed' || cleanKey === 'all' || cleanKey === 'tag-practice' || cleanKey === 'pyq') {
        return true;
      }
      if (targetSubject) {
        return q.subject?.slug?.includes(targetSubject);
      }
      const topicNames = SLUG_TO_TOPIC_NAMES[cleanKey];
      if (topicNames && topicNames.length > 0) {
        return q.topic?.name ? topicNames.includes(q.topic.name) : false;
      }
      const words = cleanKey.replace(/-/g, ' ').split(/\s+/).filter((w) => w.length > 2);
      if (words.length > 0 && q.topic?.name) {
        return q.topic.name.toLowerCase().includes(words[0]!);
      }
      return true;
    });

    type TransformedWithTags = Question & { tags?: Array<{ slug: string }> };
    const transformed: TransformedWithTags[] = filtered.map((q) => {
      const sortedOptions = [...(q.options || [])].sort((a, b) => a.option_order - b.option_order);
      const correctId = q.correct_answers?.[0];
      let correctIdx = sortedOptions.findIndex((o) => o.id === correctId);
      if (correctIdx < 0) correctIdx = 0;
      const diffRaw = q.difficulty || 'medium';
      const difficulty = (diffRaw.charAt(0).toUpperCase() + diffRaw.slice(1).toLowerCase()) as 'Easy' | 'Medium' | 'Hard';

      return {
        id: q.id,
        category: q.subject?.name || 'Quantitative Aptitude',
        topic: q.topic?.name || 'General Aptitude',
        difficulty: ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium',
        question: q.question_text,
        options: sortedOptions.length > 0 ? sortedOptions.map((o) => o.option_text) : ['Option 1', 'Option 2'],
        correctOption: correctIdx,
        explanation: q.explanation?.explanation || q.explanation?.solution || undefined,
        source: q.topic?.name || 'Aptixa Question Bank',
        tags: (q.tags || []).map((t) => ({ slug: t.slug })),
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
 * Reads from the local JSON question bank and static JSON chapter files.
 */
export async function getExamSessionQuestions(
  categoryOrChapter: string,
  limit = 25,
  difficultyFilter?: string,
  options?: { tags?: string[]; pyqOnly?: boolean }
): Promise<Question[]> {
  const normalized = normalizeDataPath(categoryOrChapter);
  const cleanSlug = resolveCleanSlug(normalized);

  // 0. Placement company/track quiz sessions (e.g. "placement", "placement-accenture", "placement/tcs")
  if (cleanSlug === 'placement' || cleanSlug.startsWith('placement-') || cleanSlug.startsWith('placement/')) {
    const companySlug =
      cleanSlug === 'placement'
        ? 'all'
        : cleanSlug.replace(/^placement[-/]/, '');
    const placementQs = await getPlacementQuizQuestions(companySlug, limit);
    if (placementQs.length > 0) {
      return placementQs;
    }
  }

  try {
    const bankQuestions = await getExamSessionQuestionsFromJsonBank(
      categoryOrChapter,
      limit,
      difficultyFilter,
      options
    );
    if (bankQuestions && bankQuestions.length > 0) {
      if (options?.tags && options.tags.length > 1) {
        return bankQuestions.slice(0, limit);
      }
      const shuffled = shuffleArray(bankQuestions);
      return shuffled.slice(0, limit);
    }
  } catch {
    // Fall through to static chapter JSON
  }

  // 2. Resilient fallback to local static JSON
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

