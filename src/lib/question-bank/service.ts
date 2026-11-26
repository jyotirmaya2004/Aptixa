import { createAdminClient } from '@/lib/supabase/admin';
import type {
  Question,
  QuestionTag,
  Subject,
  Topic,
  QuestionFilterParams,
  QuestionStatus,
  QuestionReview,
} from '@/types/question';
import { validateQuestionPayload, type ManualQuestionInput } from '@/lib/validators/question';
import {
  balanceQuestionsByTag,
  normalizeTagSlug,
  syncTagsForQuestion,
} from '@/lib/question-bank/tags';

// In-memory fallback repository when running locally without Supabase database connection
const inMemoryStore = {
  subjects: [
    {
      id: 'a0000000-0000-0000-0000-000000000001',
      name: 'Quantitative Aptitude',
      slug: 'quantitative-aptitude',
      description: 'Mathematical foundations, arithmetic, algebra, and numerical reasoning',
      created_at: new Date().toISOString(),
    },
    {
      id: 'a0000000-0000-0000-0000-000000000002',
      name: 'Logical Reasoning',
      slug: 'logical-reasoning',
      description: 'Analytical reasoning, pattern recognition, and deductions',
      created_at: new Date().toISOString(),
    },
    {
      id: 'a0000000-0000-0000-0000-000000000003',
      name: 'Verbal Ability',
      slug: 'verbal-ability',
      description: 'Grammar, reading comprehension, and vocabulary',
      created_at: new Date().toISOString(),
    },
  ] as Subject[],
  topics: [
    {
      id: 'b0000000-0000-0000-0000-000000000001',
      subject_id: 'a0000000-0000-0000-0000-000000000001',
      parent_topic_id: null,
      name: 'Arithmetic',
      description: 'Basic numerical calculations and applications',
      created_at: new Date().toISOString(),
    },
    {
      id: 'b0000000-0000-0000-0000-000000000002',
      subject_id: 'a0000000-0000-0000-0000-000000000001',
      parent_topic_id: 'b0000000-0000-0000-0000-000000000001',
      name: 'Time and Work',
      description: 'Work rate, team efficiency, and pipe cistern problems',
      created_at: new Date().toISOString(),
    },
    {
      id: 'b0000000-0000-0000-0000-000000000003',
      subject_id: 'a0000000-0000-0000-0000-000000000001',
      parent_topic_id: 'b0000000-0000-0000-0000-000000000001',
      name: 'Percentages',
      description: 'Profit, loss, discounts, and compound interest',
      created_at: new Date().toISOString(),
    },
    {
      id: 'b0000000-0000-0000-0000-000000000004',
      subject_id: 'a0000000-0000-0000-0000-000000000002',
      parent_topic_id: null,
      name: 'Deductive Logic',
      description: 'Syllogisms and direct logic statements',
      created_at: new Date().toISOString(),
    },
    {
      id: 'b0000000-0000-0000-0000-000000000005',
      subject_id: 'a0000000-0000-0000-0000-000000000003',
      parent_topic_id: null,
      name: 'Reading Comprehension',
      description: 'Passage analysis and contextual deduction',
      created_at: new Date().toISOString(),
    },
  ] as Topic[],
  questions: [
    {
      id: 'd0000000-0000-0000-0000-000000000001',
      topic_id: 'b0000000-0000-0000-0000-000000000002',
      question_text:
        'A can finish a work in 18 days and B can do the same work in 15 days. B worked for 10 days and left the job. In how many days, can A alone finish the remaining work?',
      question_type: 'single_choice',
      difficulty: 'medium',
      marks: 1.0,
      negative_marks: 0.25,
      language: 'en',
      status: 'published',
      image_url: null,
      passage_context: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      options: [
        { id: 'opt-1', question_id: 'd0000000-0000-0000-0000-000000000001', option_text: '5 days', option_order: 1 },
        { id: 'opt-2', question_id: 'd0000000-0000-0000-0000-000000000001', option_text: '5.5 days', option_order: 2 },
        { id: 'opt-3', question_id: 'd0000000-0000-0000-0000-000000000001', option_text: '6 days', option_order: 3 },
        { id: 'opt-4', question_id: 'd0000000-0000-0000-0000-000000000001', option_text: '8 days', option_order: 4 },
      ],
      correct_answers: ['opt-3'],
      explanation: {
        id: 'exp-1',
        question_id: 'd0000000-0000-0000-0000-000000000001',
        explanation: "B's 10 days work = 10/15 = 2/3. Remaining work = 1 - 2/3 = 1/3. A completes 1 work in 18 days. Thus 1/3 work is completed in (1/3) * 18 = 6 days.",
        solution: "Step 1: Calculate B's work = 2/3.\nStep 2: Remaining = 1/3.\nStep 3: Days needed by A = 1/3 * 18 = 6 days.",
      },
      tags: [
        { id: 'tag-1', name: 'Core Aptitude', slug: 'core-aptitude' },
        { id: 'tag-2', name: 'Campus Placement 2026', slug: 'campus-placement-2026' },
      ],
      source: {
        id: 'src-1',
        question_id: 'd0000000-0000-0000-0000-000000000001',
        source_type: 'curriculum',
        source_reference: 'Aptixa Quantitative Lessons — Chapter 24',
        created_by: 'system_admin',
        created_at: new Date().toISOString(),
      },
      reviews: [],
    },
    {
      id: 'd0000000-0000-0000-0000-000000000002',
      topic_id: 'b0000000-0000-0000-0000-000000000003',
      question_text:
        'Which of the following statements about successive discounts of 20% and 10% are mathematically TRUE?',
      question_type: 'multiple_choice',
      difficulty: 'hard',
      marks: 2.0,
      negative_marks: 0.5,
      language: 'en',
      status: 'published',
      image_url: null,
      passage_context: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      options: [
        { id: 'opt-11', question_id: 'd0000000-0000-0000-0000-000000000002', option_text: 'The effective single discount is 28%', option_order: 1 },
        { id: 'opt-12', question_id: 'd0000000-0000-0000-0000-000000000002', option_text: 'The effective single discount is less than the sum of individual discounts (30%)', option_order: 2 },
        { id: 'opt-13', question_id: 'd0000000-0000-0000-0000-000000000002', option_text: 'The order of applying the discounts affects the final selling price', option_order: 3 },
        { id: 'opt-14', question_id: 'd0000000-0000-0000-0000-000000000002', option_text: 'The effective multiplier on the marked price is 0.72', option_order: 4 },
      ],
      correct_answers: ['opt-11', 'opt-12', 'opt-14'],
      explanation: {
        id: 'exp-2',
        question_id: 'd0000000-0000-0000-0000-000000000002',
        explanation: 'Successive discount formula: d1 + d2 - (d1*d2)/100 = 20 + 10 - 2 = 28%. Multiplier is (1 - 0.20)*(1 - 0.10) = 0.72. Commutative property holds.',
        solution: 'Effective discount = 28%. Multiplier = 0.72.',
      },
      tags: [
        { id: 'tag-1', name: 'Core Aptitude', slug: 'core-aptitude' },
      ],
      source: {
        id: 'src-2',
        question_id: 'd0000000-0000-0000-0000-000000000002',
        source_type: 'manual',
        source_reference: 'Aptixa Competitive Question Pool',
        created_by: 'system_admin',
        created_at: new Date().toISOString(),
      },
      reviews: [],
    },
  ] as Question[],
  auditLogs: [] as Array<{
    id: string;
    user_id: string;
    action: string;
    entity_id: string;
    details: Record<string, unknown>;
    created_at: string;
  }>,
};

function hasSupabaseConnection(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
    anon &&
    !url.includes('placeholder-project') &&
    anon !== 'placeholder-anon-key'
  );
}

function isValidUuid(id?: string | null): boolean {
  if (!id) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export async function logAudit(
  action: string,
  entityId: string,
  details: Record<string, unknown>,
  userId: string = 'system_admin'
) {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      await supabase.from('audit_logs').insert({
        user_id: userId,
        action,
        entity_id: entityId,
        details,
      });
      return;
    } catch {
      // Fall through to memory log
    }
  }

  inMemoryStore.auditLogs.unshift({
    id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    user_id: userId,
    action,
    entity_id: entityId,
    details,
    created_at: new Date().toISOString(),
  });
}

export async function getSubjects(): Promise<Subject[]> {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .order('name');
      if (!error && data) return data as Subject[];
    } catch {
      // Fall through
    }
  }
  return inMemoryStore.subjects;
}

export async function getTopics(subjectId?: string): Promise<Topic[]> {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      let query = supabase.from('topics').select('*').order('name');
      if (subjectId) {
        query = query.eq('subject_id', subjectId);
      }
      const { data, error } = await query;
      if (!error && data) return data as Topic[];
    } catch {
      // Fall through
    }
  }

  if (subjectId) {
    return inMemoryStore.topics.filter((t) => t.subject_id === subjectId);
  }
  return inMemoryStore.topics;
}

function formatDbQuestionRow(item: Record<string, unknown>): Question {
  const expRaw = item['question_explanations'];
  const explanation: Question['explanation'] | null = Array.isArray(expRaw)
    ? (expRaw[0] as Question['explanation']) || null
    : (expRaw as Question['explanation']) || null;

  const srcRaw = item['question_sources'];
  const source: Question['source'] | null = Array.isArray(srcRaw)
    ? (srcRaw[0] as Question['source']) || null
    : (srcRaw as Question['source']) || null;

  const tagMappingsRaw =
    (item['question_tag_mapping'] as Array<{ question_tags?: QuestionTag | null }> | undefined) || [];
  const tags: QuestionTag[] = [];
  const seenTags = new Set<string>();
  for (const mapping of tagMappingsRaw) {
    const tag = mapping?.question_tags;
    if (tag && !seenTags.has(tag.id)) {
      seenTags.add(tag.id);
      tags.push(tag);
    }
  }

  return {
    ...(item as unknown as Question),
    options: ((item['question_options'] as Question['options']) || []).sort(
      (a, b) => a.option_order - b.option_order
    ),
    correct_answers: ((item['question_answers'] as Array<{ correct_option_id: string }>) || []).map(
      (a) => a.correct_option_id
    ),
    explanation,
    tags,
    topic: (item['topics'] as Question['topic']) || null,
    source,
  };
}

export async function getAllTags(): Promise<QuestionTag[]> {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      const { data: tagsData, error } = await supabase
        .from('question_tags')
        .select('id, name, slug, tag_type, description')
        .order('name');

      if (!error && tagsData) {
        const { data: mappings } = await supabase
          .from('question_tag_mapping')
          .select('tag_id');

        const counts = new Map<string, number>();
        for (const m of mappings || []) {
          counts.set(m.tag_id, (counts.get(m.tag_id) || 0) + 1);
        }

        return (tagsData as QuestionTag[]).map((t) => ({
          ...t,
          question_count: counts.get(t.id) || 0,
        }));
      }
    } catch {
      // Fall through to inMemoryStore
    }
  }

  const tagMap = new Map<string, QuestionTag>();
  for (const q of inMemoryStore.questions) {
    for (const t of q.tags || []) {
      const existing = tagMap.get(t.slug);
      if (existing) {
        existing.question_count = (existing.question_count || 0) + 1;
      } else {
        tagMap.set(t.slug, { ...t, question_count: 1 });
      }
    }
  }
  return Array.from(tagMap.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getQuestions(params: QuestionFilterParams = {}): Promise<{
  questions: Question[];
  total: number;
}> {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();

      // Resolve tag filter -> question IDs when tag or tags are provided
      const targetTagSlugs = Array.from(
        new Set(
          [
            ...(params.tag ? [normalizeTagSlug(params.tag)] : []),
            ...(params.tags || []).map((t) => normalizeTagSlug(t)),
          ].filter(Boolean)
        )
      );

      let tagMatchedQuestionIds: string[] | null = null;
      if (targetTagSlugs.length > 0) {
        const { data: tagRows } = await supabase
          .from('question_tags')
          .select('id, slug')
          .in('slug', targetTagSlugs);

        const tagIds = (tagRows || []).map((t) => t.id);
        if (tagIds.length === 0) {
          return { questions: [], total: 0 };
        }

        const { data: mapRows } = await supabase
          .from('question_tag_mapping')
          .select('question_id')
          .in('tag_id', tagIds);

        tagMatchedQuestionIds = Array.from(
          new Set((mapRows || []).map((m) => m.question_id))
        );
        if (tagMatchedQuestionIds.length === 0) {
          return { questions: [], total: 0 };
        }
      }

      let query = supabase.from('questions').select(
        `
          *,
          question_options (*),
          question_answers (*),
          question_explanations (*),
          topics (*),
          question_sources (*),
          question_tag_mapping (
            question_tags (id, name, slug, tag_type)
          )
        `,
        { count: 'exact' }
      );

      if (params.status) query = query.eq('status', params.status);
      if (params.difficulty) query = query.eq('difficulty', params.difficulty);
      if (params.question_type) query = query.eq('question_type', params.question_type);
      if (params.topic_id) query = query.eq('topic_id', params.topic_id);
      if (params.course_node_id) query = query.eq('course_node_id', params.course_node_id);
      if (typeof params.is_pyq === 'boolean') query = query.eq('is_pyq', params.is_pyq);
      if (params.search) query = query.ilike('question_text', `%${params.search}%`);
      if (tagMatchedQuestionIds) {
        query = query.in('id', tagMatchedQuestionIds.slice(0, 500));
      }

      const page = params.page || 1;
      const limit = params.limit || 20;
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data, count, error } = await query
        .range(from, to)
        .order('created_at', { ascending: false });

      if (!error && data) {
        const formatted = (data as unknown as Array<Record<string, unknown>>).map(formatDbQuestionRow);
        const balanced =
          targetTagSlugs.length > 1
            ? balanceQuestionsByTag(formatted, targetTagSlugs, limit)
            : formatted;
        return { questions: balanced, total: count || balanced.length };
      }
    } catch {
      // Fall through to inMemoryStore
    }
  }

  let filtered = [...inMemoryStore.questions];

  if (params.status) {
    filtered = filtered.filter((q) => q.status === params.status);
  }
  if (params.difficulty) {
    filtered = filtered.filter((q) => q.difficulty === params.difficulty);
  }
  if (params.question_type) {
    filtered = filtered.filter((q) => q.question_type === params.question_type);
  }
  if (params.topic_id) {
    filtered = filtered.filter((q) => q.topic_id === params.topic_id);
  }
  if (params.course_node_id) {
    filtered = filtered.filter((q) => q.course_node_id === params.course_node_id);
  }
  if (typeof params.is_pyq === 'boolean') {
    filtered = filtered.filter((q) => Boolean(q.is_pyq) === params.is_pyq);
  }
  const filterTags = [
    ...(params.tag ? [normalizeTagSlug(params.tag)] : []),
    ...(params.tags || []).map((t) => normalizeTagSlug(t)),
  ].filter(Boolean);
  if (filterTags.length > 0) {
    const tagSet = new Set(filterTags);
    filtered = filtered.filter((q) =>
      (q.tags || []).some((t) => tagSet.has(normalizeTagSlug(t.slug)))
    );
  }
  if (params.search) {
    const s = params.search.toLowerCase();
    filtered = filtered.filter((q) => q.question_text.toLowerCase().includes(s));
  }

  // Populate topics and subjects
  const mapped = filtered.map((q) => {
    const topic = inMemoryStore.topics.find((t) => t.id === q.topic_id) || null;
    const subject = topic
      ? inMemoryStore.subjects.find((s) => s.id === topic.subject_id) || null
      : null;
    return { ...q, topic, subject };
  });

  const balanced =
    filterTags.length > 1 ? balanceQuestionsByTag(mapped, filterTags, params.limit) : mapped;

  return { questions: balanced, total: balanced.length };
}

/**
 * Retrieves published questions on an equal-tag & topic basis:
 * Union of direct course_node / lesson matches and tag matches,
 * deduplicated and balanced across matched tags.
 */
export async function getQuestionsByNodeOrTags(params: {
  courseNodeIds?: string[];
  lessonId?: string;
  tagSlugs?: string[];
  isPyq?: boolean;
  limit?: number;
}): Promise<Question[]> {
  if (!hasSupabaseConnection()) {
    return [];
  }

  try {
    const supabase = createAdminClient();
    const limit = params.limit || 60;
    const normalizedSlugs = Array.from(
      new Set((params.tagSlugs || []).map((t) => normalizeTagSlug(t)).filter(Boolean))
    );

    const candidateIdSet = new Set<string>();

    // 1. Direct course_node_id or lesson_id matches
    const directFilters: string[] = [];
    if (params.lessonId) {
      directFilters.push(`lesson_id.eq.${params.lessonId}`);
    }
    if (params.courseNodeIds && params.courseNodeIds.length > 0) {
      for (const nid of params.courseNodeIds.slice(0, 20)) {
        directFilters.push(`course_node_id.eq.${nid}`);
      }
    }

    if (directFilters.length > 0) {
      let directQuery = supabase
        .from('questions')
        .select('id')
        .eq('status', 'published')
        .or(directFilters.join(','));
      if (typeof params.isPyq === 'boolean') {
        directQuery = directQuery.eq('is_pyq', params.isPyq);
      }
      const { data: directRows } = await directQuery.limit(500);
      for (const r of directRows || []) {
        candidateIdSet.add(r.id);
      }
    }

    // 2. Tag-based matches (equal basis with primary topic/node storage)
    if (normalizedSlugs.length > 0) {
      const { data: tagRows } = await supabase
        .from('question_tags')
        .select('id')
        .in('slug', normalizedSlugs);

      const tagIds = (tagRows || []).map((t) => t.id);
      if (tagIds.length > 0) {
        const { data: mappingRows } = await supabase
          .from('question_tag_mapping')
          .select('question_id')
          .in('tag_id', tagIds)
          .limit(1000);

        for (const m of mappingRows || []) {
          candidateIdSet.add(m.question_id);
        }
      }
    }

    const candidateIds = Array.from(candidateIdSet).slice(0, 500);
    if (candidateIds.length === 0) {
      return [];
    }

    let qQuery = supabase
      .from('questions')
      .select(`
        *,
        question_options (*),
        question_answers (*),
        question_explanations (*),
        topics (*),
        question_sources (*),
        question_tag_mapping (
          question_tags (id, name, slug, tag_type)
        )
      `)
      .in('id', candidateIds)
      .eq('status', 'published');

    if (typeof params.isPyq === 'boolean') {
      qQuery = qQuery.eq('is_pyq', params.isPyq);
    }

    const { data, error } = await qQuery.order('created_at', { ascending: false });
    if (error || !data) {
      return [];
    }

    const formatted = (data as unknown as Array<Record<string, unknown>>).map(formatDbQuestionRow);
    return balanceQuestionsByTag(formatted, normalizedSlugs, limit);
  } catch {
    return [];
  }
}

export async function getQuestionById(
  id: string,
  includeAnswerKey: boolean = false
): Promise<Question | null> {
  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from('questions')
        .select(`
          *,
          question_options (*),
          question_answers (*),
          question_explanations (*),
          topics (*),
          question_sources (*),
          question_tag_mapping (
            question_tags (id, name, slug, tag_type)
          )
        `)
        .eq('id', id)
        .single();

      if (!error && data) {
        const formatted = formatDbQuestionRow(data as unknown as Record<string, unknown>);

        if (!includeAnswerKey) {
          const { correct_answers: _unused, ...rest } = formatted;
          void _unused;
          return rest as Question;
        }

        return formatted;
      }
    } catch {
      // Fall through to inMemoryStore
    }
  }

  const found = inMemoryStore.questions.find((q) => q.id === id);
  if (!found) return null;

  if (!includeAnswerKey) {
    const { correct_answers: _unused, ...rest } = found;
    void _unused;
    return rest as Question;
  }

  return found;
}

export async function createQuestion(
  input: ManualQuestionInput,
  userId: string = 'admin'
): Promise<{ success: boolean; question?: Question; error?: string }> {
  const validated = validateQuestionPayload(input);
  if (!validated.success) {
    return { success: false, error: validated.errors.map((e) => e.message).join('; ') };
  }

  const qData = validated.data;
  const questionId = isValidUuid(qData.id) ? qData.id! : crypto.randomUUID();

  // Prepare options with IDs
  const createdOptions = qData.options.map((opt, idx) => ({
    id: isValidUuid(opt.id) ? opt.id! : crypto.randomUUID(),
    question_id: questionId,
    option_text: opt.option_text,
    option_order: opt.option_order || idx + 1,
    is_correct: opt.is_correct,
  }));

  const correctAnswers = createdOptions
    .filter((o) => o.is_correct)
    .map((o) => o.id);

  const explanationId = crypto.randomUUID();
  const sourceId = crypto.randomUUID();

  const isPyqFlag = Boolean(
    qData.is_pyq ||
      qData.source_type === 'past_paper' ||
      qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
  );
  const tagNamesWithPyq = isPyqFlag && !qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
    ? [...qData.tags, 'PYQ']
    : qData.tags;

  const newQuestion: Question = {
    id: questionId,
    topic_id: qData.topic_id,
    question_text: qData.question_text,
    question_type: qData.question_type,
    difficulty: qData.difficulty,
    marks: qData.marks,
    negative_marks: qData.negative_marks,
    language: qData.language,
    status: qData.status,
    is_pyq: isPyqFlag,
    pyq_year: qData.pyq_year ?? null,
    pyq_exam_id: qData.pyq_exam_id ?? null,
    image_url: qData.image_url || null,
    passage_context: qData.passage_context || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    options: createdOptions.map(({ id, question_id, option_text, option_order }) => ({
      id,
      question_id,
      option_text,
      option_order,
    })),
    correct_answers: correctAnswers,
    explanation: {
      id: explanationId,
      question_id: questionId,
      explanation: qData.explanation,
      solution: qData.solution || null,
    },
    tags: tagNamesWithPyq.map((name) => ({
      id: crypto.randomUUID(),
      name,
      slug: normalizeTagSlug(name),
    })),
    source: {
      id: sourceId,
      question_id: questionId,
      source_type: qData.source_type,
      source_reference: qData.source_reference || null,
      created_by: userId,
      created_at: new Date().toISOString(),
    },
    reviews: [],
  };

  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      // Insert question
      const { error: qError } = await supabase.from('questions').insert({
        id: questionId,
        topic_id: qData.topic_id,
        question_text: qData.question_text,
        question_type: qData.question_type,
        difficulty: qData.difficulty,
        marks: qData.marks,
        negative_marks: qData.negative_marks,
        language: qData.language,
        status: qData.status,
        is_pyq: isPyqFlag,
        pyq_year: qData.pyq_year ?? null,
        pyq_exam_id: isValidUuid(qData.pyq_exam_id) ? qData.pyq_exam_id : null,
        image_url: qData.image_url || null,
        passage_context: qData.passage_context || null,
      });

      if (qError) throw qError;

      // Insert options
      const { error: optError } = await supabase.from('question_options').insert(
        createdOptions.map((o) => ({
          id: o.id,
          question_id: questionId,
          option_text: o.option_text,
          option_order: o.option_order,
        }))
      );
      if (optError) throw optError;

      // Insert answers
      const { error: ansError } = await supabase.from('question_answers').insert(
        correctAnswers.map((optId) => ({
          id: crypto.randomUUID(),
          question_id: questionId,
          correct_option_id: optId,
        }))
      );
      if (ansError) throw ansError;

      // Insert explanation
      const { error: expError } = await supabase.from('question_explanations').insert({
        id: explanationId,
        question_id: questionId,
        explanation: qData.explanation,
        solution: qData.solution || null,
      });
      if (expError) throw expError;

      // Insert source
      const { error: srcError } = await supabase.from('question_sources').insert({
        id: sourceId,
        question_id: questionId,
        source_type: qData.source_type,
        source_reference: qData.source_reference || null,
        created_by: userId,
      });
      if (srcError) throw srcError;

      // Persist tags & tag mappings
      if (tagNamesWithPyq.length > 0) {
        const syncedTags = await syncTagsForQuestion(supabase, questionId, tagNamesWithPyq);
        if (syncedTags.length > 0) {
          newQuestion.tags = syncedTags;
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Database insert failed';
      return { success: false, error: msg };
    }
  }

  inMemoryStore.questions.unshift(newQuestion);
  await logAudit('CREATE_QUESTION', questionId, { question_text: qData.question_text, status: qData.status }, userId);

  return { success: true, question: newQuestion };
}

export async function updateQuestionStatus(
  questionId: string,
  newStatus: QuestionStatus,
  reviewerId: string = 'reviewer',
  comments?: string
): Promise<{ success: boolean; error?: string }> {
  const found = inMemoryStore.questions.find((q) => q.id === questionId);
  if (found) {
    found.status = newStatus;
    found.updated_at = new Date().toISOString();
    found.reviews = found.reviews || [];
    const reviewRecord: QuestionReview = {
      id: `rev-${Date.now()}`,
      question_id: questionId,
      reviewer_id: reviewerId,
      decision: newStatus === 'approved' || newStatus === 'published' ? 'approved' : 'rejected',
      comments: comments || null,
      reviewed_at: new Date().toISOString(),
    };
    found.reviews.unshift(reviewRecord);
  }

  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();
      await supabase
        .from('questions')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', questionId);

      await supabase.from('question_reviews').insert({
        id: crypto.randomUUID(),
        question_id: questionId,
        reviewer_id: reviewerId,
        decision: newStatus === 'approved' || newStatus === 'published' ? 'approved' : 'rejected',
        comments: comments || null,
      });
    } catch {
      // Ignore fallback
    }
  }

  await logAudit('UPDATE_QUESTION_STATUS', questionId, { status: newStatus, comments }, reviewerId);
  return { success: true };
}

export async function duplicateQuestion(
  questionId: string,
  userId: string = 'admin'
): Promise<{ success: boolean; question?: Question; error?: string }> {
  const existing = await getQuestionById(questionId, true);
  if (!existing) return { success: false, error: 'Question not found' };

  const input: ManualQuestionInput = {
    subject_id: existing.subject?.id || inMemoryStore.subjects[0]?.id || '',
    topic_id: existing.topic_id,
    question_text: `[COPY] ${existing.question_text}`,
    question_type: existing.question_type,
    difficulty: existing.difficulty,
    marks: existing.marks,
    negative_marks: existing.negative_marks,
    language: existing.language,
    status: 'draft',
    image_url: existing.image_url,
    passage_context: existing.passage_context,
    options: (existing.options || []).map((o) => ({
      option_text: o.option_text,
      option_order: o.option_order,
      is_correct: existing.correct_answers?.includes(o.id) || false,
    })),
    explanation: existing.explanation?.explanation || 'Detailed explanation',
    solution: existing.explanation?.solution || null,
    tags: (existing.tags || []).map((t) => t.name),
    is_pyq: Boolean(existing.is_pyq),
    pyq_year: existing.pyq_year ?? null,
    pyq_exam_id: existing.pyq_exam_id ?? null,
    source_type: 'manual',
    source_reference: `Duplicated from ${existing.id}`,
  };

  return createQuestion(input, userId);
}

export async function updateQuestion(
  questionId: string,
  input: ManualQuestionInput,
  userId: string = 'admin'
): Promise<{ success: boolean; question?: Question; error?: string }> {
  const validated = validateQuestionPayload(input);
  if (!validated.success) {
    return { success: false, error: validated.errors.map((e) => e.message).join('; ') };
  }

  const qData = validated.data;

  const isPyqFlag = Boolean(
    qData.is_pyq ||
      qData.source_type === 'past_paper' ||
      qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
  );
  const tagNamesWithPyq = isPyqFlag && !qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
    ? [...qData.tags, 'PYQ']
    : qData.tags;

  if (hasSupabaseConnection()) {
    try {
      const supabase = createAdminClient();

      // 1. Update questions record
      const { error: qError } = await supabase
        .from('questions')
        .update({
          topic_id: qData.topic_id,
          question_text: qData.question_text,
          question_type: qData.question_type,
          difficulty: qData.difficulty,
          marks: qData.marks,
          negative_marks: qData.negative_marks,
          language: qData.language,
          status: qData.status,
          is_pyq: isPyqFlag,
          pyq_year: qData.pyq_year ?? null,
          pyq_exam_id: isValidUuid(qData.pyq_exam_id) ? qData.pyq_exam_id : null,
          image_url: qData.image_url || null,
          passage_context: qData.passage_context || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', questionId);

      if (qError) throw qError;

      // 2. Cleanly replace options and answers
      await supabase.from('question_answers').delete().eq('question_id', questionId);
      await supabase.from('question_options').delete().eq('question_id', questionId);

      const createdOptions = qData.options.map((opt, idx) => ({
        id: isValidUuid(opt.id) ? opt.id! : crypto.randomUUID(),
        question_id: questionId,
        option_text: opt.option_text,
        option_order: opt.option_order || idx + 1,
        is_correct: opt.is_correct,
      }));

      const { error: optErr } = await supabase.from('question_options').insert(
        createdOptions.map((o) => ({
          id: o.id,
          question_id: o.question_id,
          option_text: o.option_text,
          option_order: o.option_order,
        }))
      );
      if (optErr) throw optErr;

      const correctOptionIds = createdOptions.filter((o) => o.is_correct).map((o) => o.id);
      if (correctOptionIds.length > 0) {
        const { error: ansErr } = await supabase.from('question_answers').insert(
          correctOptionIds.map((optId) => ({
            id: crypto.randomUUID(),
            question_id: questionId,
            correct_option_id: optId,
          }))
        );
        if (ansErr) throw ansErr;
      }

      // 3. Upsert explanation
      await supabase.from('question_explanations').upsert(
        {
          question_id: questionId,
          explanation: qData.explanation,
          solution: qData.solution || null,
        },
        { onConflict: 'question_id' }
      );

      // 4. Synchronize tags
      await syncTagsForQuestion(supabase, questionId, tagNamesWithPyq, {
        replaceExisting: true,
      });

      await logAudit('UPDATE_QUESTION', questionId, { question_text: qData.question_text, status: qData.status }, userId);
      const updated = await getQuestionById(questionId, true);
      return { success: true, question: updated || undefined };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update question in database';
      return { success: false, error: msg };
    }
  }

  // Fallback in-memory
  const foundIdx = inMemoryStore.questions.findIndex((q) => q.id === questionId);
  if (foundIdx >= 0) {
    const existing = inMemoryStore.questions[foundIdx]!;
    const updatedQuestion: Question = {
      ...existing,
      topic_id: qData.topic_id,
      question_text: qData.question_text,
      question_type: qData.question_type,
      difficulty: qData.difficulty,
      marks: qData.marks,
      negative_marks: qData.negative_marks,
      language: qData.language,
      status: qData.status,
      options: qData.options.map((opt, idx) => ({
        id: opt.id || `opt-${idx + 1}`,
        question_id: questionId,
        option_text: opt.option_text,
        option_order: opt.option_order || idx + 1,
      })),
      correct_answers: qData.options.filter((o) => o.is_correct).map((o, idx) => o.id || `opt-${idx + 1}`),
      explanation: {
        id: existing.explanation?.id || `exp-${questionId}`,
        question_id: questionId,
        explanation: qData.explanation,
        solution: qData.solution || null,
      },
      updated_at: new Date().toISOString(),
    };
    inMemoryStore.questions[foundIdx] = updatedQuestion;
    return { success: true, question: updatedQuestion };
  }

  return { success: false, error: 'Question not found' };
}

