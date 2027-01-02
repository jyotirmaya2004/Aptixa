import { randomUUID } from 'node:crypto';
import { readJsonStore, writeJsonStore } from '@/lib/json-store';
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

interface AuditLogEntry {
  id: string;
  user_id: string;
  action: string;
  entity_id: string;
  details: Record<string, unknown>;
  created_at: string;
}

interface QuestionBankStore {
  subjects: Subject[];
  topics: Topic[];
  tags: QuestionTag[];
  questions: Question[];
  auditLogs: AuditLogEntry[];
}

const QUESTION_BANK_FILE = 'question_bank.json';

function createInitialQuestionBankStore(): QuestionBankStore {
  const now = new Date().toISOString();
  return {
    subjects: [
      {
        id: 'a0000000-0000-0000-0000-000000000001',
        name: 'Quantitative Aptitude',
        slug: 'quantitative-aptitude',
        description: 'Mathematical foundations, arithmetic, algebra, and numerical reasoning',
        created_at: now,
      },
      {
        id: 'a0000000-0000-0000-0000-000000000002',
        name: 'Logical Reasoning',
        slug: 'logical-reasoning',
        description: 'Analytical reasoning, pattern recognition, and deductions',
        created_at: now,
      },
      {
        id: 'a0000000-0000-0000-0000-000000000003',
        name: 'Verbal Ability',
        slug: 'verbal-ability',
        description: 'Grammar, reading comprehension, and vocabulary',
        created_at: now,
      },
    ],
    topics: [
      {
        id: 'b0000000-0000-0000-0000-000000000001',
        subject_id: 'a0000000-0000-0000-0000-000000000001',
        parent_topic_id: null,
        name: 'Arithmetic',
        description: 'Basic numerical calculations and applications',
        created_at: now,
      },
      {
        id: 'b0000000-0000-0000-0000-000000000002',
        subject_id: 'a0000000-0000-0000-0000-000000000001',
        parent_topic_id: 'b0000000-0000-0000-0000-000000000001',
        name: 'Time and Work',
        description: 'Work rate, team efficiency, and pipe cistern problems',
        created_at: now,
      },
      {
        id: 'b0000000-0000-0000-0000-000000000003',
        subject_id: 'a0000000-0000-0000-0000-000000000001',
        parent_topic_id: 'b0000000-0000-0000-0000-000000000001',
        name: 'Percentages',
        description: 'Profit, loss, discounts, and compound interest',
        created_at: now,
      },
      {
        id: 'b0000000-0000-0000-0000-000000000004',
        subject_id: 'a0000000-0000-0000-0000-000000000002',
        parent_topic_id: null,
        name: 'Deductive Logic',
        description: 'Syllogisms and direct logic statements',
        created_at: now,
      },
      {
        id: 'b0000000-0000-0000-0000-000000000005',
        subject_id: 'a0000000-0000-0000-0000-000000000003',
        parent_topic_id: null,
        name: 'Reading Comprehension',
        description: 'Passage analysis and contextual deduction',
        created_at: now,
      },
    ],
    tags: [
      { id: 'tag-1', name: 'Core Aptitude', slug: 'core-aptitude', tag_type: 'concept', question_count: 2 },
      { id: 'tag-2', name: 'Campus Placement 2026', slug: 'campus-placement-2026', tag_type: 'exam', question_count: 1 },
    ],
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
        created_at: now,
        updated_at: now,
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
          source_type: 'manual',
          source_reference: 'Aptixa Quantitative Lessons — Chapter 24',
          created_by: 'system_admin',
          created_at: now,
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
        created_at: now,
        updated_at: now,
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
          created_at: now,
        },
        reviews: [],
      },
    ],
    auditLogs: [],
  };
}

async function getStore(): Promise<QuestionBankStore> {
  return readJsonStore<QuestionBankStore>(QUESTION_BANK_FILE, createInitialQuestionBankStore);
}

async function saveStore(store: QuestionBankStore): Promise<void> {
  await writeJsonStore(QUESTION_BANK_FILE, store);
}

function hydrateQuestion(store: QuestionBankStore, q: Question): Question {
  const topic = store.topics.find((t) => t.id === q.topic_id) || null;
  const subject = topic
    ? store.subjects.find((s) => s.id === topic.subject_id) || null
    : null;
  return { ...q, topic, subject };
}

export async function logAudit(
  action: string,
  entityId: string,
  details: Record<string, unknown>,
  userId: string = 'system_admin'
) {
  const store = await getStore();
  store.auditLogs.unshift({
    id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    user_id: userId,
    action,
    entity_id: entityId,
    details,
    created_at: new Date().toISOString(),
  });
  if (store.auditLogs.length > 500) {
    store.auditLogs.length = 500;
  }
  await saveStore(store);
}

export async function getSubjects(): Promise<Subject[]> {
  const store = await getStore();
  return [...store.subjects].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getTopics(subjectId?: string): Promise<Topic[]> {
  const store = await getStore();
  const list = subjectId
    ? store.topics.filter((t) => t.subject_id === subjectId)
    : store.topics;
  return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllTags(): Promise<QuestionTag[]> {
  const store = await getStore();
  const tagMap = new Map<string, QuestionTag>();

  for (const t of store.tags || []) {
    tagMap.set(t.slug, { ...t, question_count: 0 });
  }

  for (const q of store.questions) {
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
  const store = await getStore();
  let filtered = [...store.questions];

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
      (q.tags || []).some((t) => tagSet.has(normalizeTagSlug(t?.slug ?? '')))
    );
  }

  if (params.search) {
    const s = params.search.toLowerCase();
    filtered = filtered.filter((q) => (q.question_text ?? '').toLowerCase().includes(s));
  }

  const mapped = filtered.map((q) => hydrateQuestion(store, q));
  const balanced =
    filterTags.length > 1 ? balanceQuestionsByTag(mapped, filterTags, params.limit) : mapped;

  const limit = params.limit;
  const result = limit ? balanced.slice(0, limit) : balanced;
  return { questions: result, total: balanced.length };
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
  const store = await getStore();
  const limit = params.limit || 60;
  const normalizedSlugs = Array.from(
    new Set((params.tagSlugs || []).map((t) => normalizeTagSlug(t)).filter(Boolean))
  );
  const tagSet = new Set(normalizedSlugs);
  const nodeSet = new Set(params.courseNodeIds || []);

  const matched = store.questions.filter((q) => {
    if (q.status !== 'published') return false;
    if (typeof params.isPyq === 'boolean' && Boolean(q.is_pyq) !== params.isPyq) {
      return false;
    }

    const directMatch =
      (params.lessonId && q.lesson_id === params.lessonId) ||
      (q.course_node_id && nodeSet.has(q.course_node_id));

    const tagMatch =
      tagSet.size > 0 &&
      (q.tags || []).some((t) => tagSet.has(normalizeTagSlug(t.slug)));

    return Boolean(directMatch || tagMatch);
  });

  const hydrated = matched.map((q) => hydrateQuestion(store, q));
  return balanceQuestionsByTag(hydrated, normalizedSlugs, limit);
}

export async function getQuestionById(
  id: string,
  includeAnswerKey: boolean = false
): Promise<Question | null> {
  const store = await getStore();
  const found = store.questions.find((q) => q.id === id);
  if (!found) return null;

  const hydrated = hydrateQuestion(store, found);
  if (!includeAnswerKey) {
    const { correct_answers: _unused, ...rest } = hydrated;
    void _unused;
    return rest as Question;
  }

  return hydrated;
}

export async function createQuestion(
  input: ManualQuestionInput,
  userId: string = 'admin'
): Promise<{ success: boolean; question?: Question; error?: string }> {
  const validated = validateQuestionPayload(input);
  if (!validated.success) {
    return { success: false, error: validated.errors.map((e) => e.message).join('; ') };
  }

  const store = await getStore();
  const qData = validated.data;
  const questionId = randomUUID();
  const now = new Date().toISOString();

  const isPyqFlag = Boolean(
    qData.is_pyq ||
      qData.source_type === 'past_paper' ||
      qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
  );
  const tagNamesWithPyq =
    isPyqFlag && !qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
      ? [...qData.tags, 'PYQ']
      : qData.tags;

  const options = qData.options.map((opt, idx) => ({
    id: randomUUID(),
    question_id: questionId,
    option_text: opt.option_text,
    option_order: opt.option_order || idx + 1,
    is_correct: opt.is_correct,
  }));

  const correctIds = options.filter((o) => o.is_correct).map((o) => o.id);
  const syncedTags = syncTagsForQuestion(store.tags, tagNamesWithPyq);

  const newQuestion: Question = {
    id: questionId,
    topic_id: qData.topic_id,
    course_node_id: null,
    lesson_id: null,
    question_text: qData.question_text,
    question_type: qData.question_type,
    difficulty: qData.difficulty,
    marks: qData.marks,
    negative_marks: qData.negative_marks,
    language: qData.language,
    status: qData.status || 'draft',
    image_url: qData.image_url || null,
    passage_context: qData.passage_context || null,
    is_pyq: isPyqFlag,
    pyq_year: qData.pyq_year || null,
    pyq_exam_id: qData.pyq_exam_id || null,
    created_at: now,
    updated_at: now,
    options: options.map(({ is_correct: _ic, ...rest }) => {
      void _ic;
      return rest;
    }),
    correct_answers: correctIds,
    explanation: {
      id: randomUUID(),
      question_id: questionId,
      explanation: qData.explanation,
      solution: qData.solution || null,
    },
    tags: syncedTags,
    source: {
      id: randomUUID(),
      question_id: questionId,
      source_type: qData.source_type || 'manual',
      source_reference: qData.source_reference || null,
      created_by: userId,
      created_at: now,
    },
    reviews: [],
  };

  store.questions.unshift(newQuestion);
  await saveStore(store);
  await logAudit('CREATE_QUESTION', questionId, { status: newQuestion.status }, userId);
  return { success: true, question: hydrateQuestion(store, newQuestion) };
}

export async function updateQuestionStatus(
  questionId: string,
  newStatus: QuestionStatus,
  reviewerId: string = 'reviewer',
  comments?: string
): Promise<{ success: boolean; error?: string }> {
  const store = await getStore();
  const found = store.questions.find((q) => q.id === questionId);
  if (!found) {
    return { success: false, error: 'Question not found' };
  }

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

  await saveStore(store);
  await logAudit('UPDATE_QUESTION_STATUS', questionId, { status: newStatus, comments }, reviewerId);
  return { success: true };
}

export async function duplicateQuestion(
  questionId: string,
  userId: string = 'admin'
): Promise<{ success: boolean; question?: Question; error?: string }> {
  const store = await getStore();
  const existing = await getQuestionById(questionId, true);
  if (!existing) return { success: false, error: 'Question not found' };

  const input: ManualQuestionInput = {
    subject_id: existing.subject?.id || store.subjects[0]?.id || '',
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

  const store = await getStore();
  const existingIdx = store.questions.findIndex((q) => q.id === questionId);
  if (existingIdx < 0) {
    return { success: false, error: 'Question not found' };
  }

  const existing = store.questions[existingIdx]!;
  const qData = validated.data;
  const now = new Date().toISOString();

  const isPyqFlag = Boolean(
    qData.is_pyq ||
      qData.source_type === 'past_paper' ||
      qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
  );
  const tagNamesWithPyq =
    isPyqFlag && !qData.tags.some((t) => normalizeTagSlug(t) === 'pyq')
      ? [...qData.tags, 'PYQ']
      : qData.tags;

  const newOptions = qData.options.map((opt, idx) => ({
    id: randomUUID(),
    question_id: questionId,
    option_text: opt.option_text,
    option_order: opt.option_order || idx + 1,
    is_correct: opt.is_correct,
  }));
  const newCorrectIds = newOptions.filter((o) => o.is_correct).map((o) => o.id);
  const syncedTags = syncTagsForQuestion(store.tags, tagNamesWithPyq);

  const updated: Question = {
    ...existing,
    topic_id: qData.topic_id,
    course_node_id: existing.course_node_id ?? null,
    lesson_id: existing.lesson_id ?? null,
    question_text: qData.question_text,
    question_type: qData.question_type,
    difficulty: qData.difficulty,
    marks: qData.marks,
    negative_marks: qData.negative_marks,
    language: qData.language,
    status: qData.status || existing.status,
    image_url: qData.image_url || null,
    passage_context: qData.passage_context || null,
    is_pyq: isPyqFlag,
    pyq_year: qData.pyq_year ?? existing.pyq_year ?? null,
    pyq_exam_id: qData.pyq_exam_id ?? existing.pyq_exam_id ?? null,
    updated_at: now,
    options: newOptions.map(({ is_correct: _ic, ...rest }) => {
      void _ic;
      return rest;
    }),
    correct_answers: newCorrectIds,
    explanation: {
      id: existing.explanation?.id || randomUUID(),
      question_id: questionId,
      explanation: qData.explanation,
      solution: qData.solution || null,
    },
    tags: syncedTags,
  };

  store.questions[existingIdx] = updated;
  await saveStore(store);
  await logAudit('UPDATE_QUESTION', questionId, { status: updated.status }, userId);
  return { success: true, question: hydrateQuestion(store, updated) };
}
