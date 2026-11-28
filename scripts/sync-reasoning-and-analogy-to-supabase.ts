import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { Client } from 'pg';
import { ANALOGY_SUBTOPIC_BUNDLES } from '../src/lib/lms/analogy-subtopics-data';
import { CLASSIFICATION_SUBTOPIC_BUNDLES } from '../src/lib/lms/classification-data';
import { SERIES_SUBTOPIC_BUNDLES } from '../src/lib/lms/series-completion-data';
import { CODING_SUBTOPIC_BUNDLES } from '../src/lib/lms/coding-decoding-data';
import { ALPHABET_SUBTOPIC_BUNDLES } from '../src/lib/lms/alphabet-test-data';
import { WORD_FORMATION_SUBTOPIC_BUNDLES } from '../src/lib/lms/word-formation-data';
import { DICTIONARY_ORDER_SUBTOPIC_BUNDLES } from '../src/lib/lms/dictionary-order-data';
import { MATH_OPS_SUBTOPIC_BUNDLES } from '../src/lib/lms/mathematical-operations-data';
import { BLOOD_RELATIONS_SUBTOPIC_BUNDLES } from '../src/lib/lms/blood-relations-data';
import { DIRECTION_DISTANCE_SUBTOPIC_BUNDLES } from '../src/lib/lms/direction-distance-data';
import { RANKING_ORDER_SUBTOPIC_BUNDLES } from '../src/lib/lms/ranking-order-data';
import { LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES } from '../src/lib/lms/logical-sequence-data';
import { SYLLOGISM_SUBTOPIC_BUNDLES } from '../src/lib/lms/syllogism-data';
import { INEQUALITY_SUBTOPIC_BUNDLES } from '../src/lib/lms/inequality-data';
import { VENN_DIAGRAM_SUBTOPIC_BUNDLES } from '../src/lib/lms/venn-diagram-data';
import { STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES } from '../src/lib/lms/statement-conclusion-data';
import { STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES } from '../src/lib/lms/statement-assumption-data';
import { STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES } from '../src/lib/lms/statement-argument-data';
import { STATEMENT_INFERENCE_SUBTOPIC_BUNDLES } from '../src/lib/lms/statement-inference-data';
import { inferTagType } from '../src/lib/question-bank/tags';

interface TaxNode {
  id: string;
  parent_id: string | null;
  course_branch: string;
  serial_number: string;
  slug: string;
  title: string;
  node_type: string;
  depth: number;
  path: string;
  description: string;
  display_order?: number;
  children?: TaxNode[];
  delivery_units?: TaxNode[];
}

function deterministicUuid(seed: string): string {
  const hash = crypto.createHash('md5').update(seed).digest('hex');
  return [
    hash.substring(0, 8),
    hash.substring(8, 12),
    '4' + hash.substring(13, 16),
    '8' + hash.substring(17, 20),
    hash.substring(20, 32),
  ].join('-');
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set.');
  }

  const taxPath = path.join(process.cwd(), 'public', 'data', 'course_taxonomy.json');
  const tax = JSON.parse(fs.readFileSync(taxPath, 'utf-8')) as {
    branches: TaxNode[];
    flat_nodes: TaxNode[];
  };

  const reasoningBranch = tax.branches.find((b) => b.path === '01_Reasoning_Ability');
  if (!reasoningBranch) {
    throw new Error('01_Reasoning_Ability missing in course_taxonomy.json');
  }

  const useSsl = !connectionString.includes('127.0.0.1') && !connectionString.includes('localhost');
  const client = new Client({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });
  await client.connect();
  console.log('Connected to PostgreSQL database.');

  try {
    await client.query('BEGIN');

    // Fetch existing DB nodes by path so existing UUIDs (like Logical_Reasoning a000...0001) are preserved
    const existingRes = await client.query<{ id: string; path: string }>(
      `SELECT id, path FROM public.course_nodes WHERE path LIKE '01_Reasoning_Ability%'`
    );
    const dbIdByPath = new Map<string, string>();
    for (const row of existingRes.rows) {
      dbIdByPath.set(row.path, row.id);
    }

    const courseId = 'c0000000-0000-0000-0000-000000000001';

    // Walk full Reasoning folder structure (branch -> 10 subjects -> 44 chapters -> 5 Analogy subtopics)
    const walkList: TaxNode[] = [];
    function collect(node: TaxNode) {
      if (node.node_type !== 'unit') {
        walkList.push(node);
      }
      for (const child of node.children || []) {
        collect(child);
      }
    }
    collect(reasoningBranch);

    let syncedNodes = 0;
    for (const node of walkList) {
      const resolvedId = dbIdByPath.get(node.path) || node.id;
      const parentPath = node.path.includes('/')
        ? node.path.slice(0, node.path.lastIndexOf('/'))
        : null;
      const resolvedParentId = parentPath ? dbIdByPath.get(parentPath) || node.parent_id : null;
      const mappedType = node.node_type === 'branch' ? 'course' : node.node_type;

      await client.query(
        `INSERT INTO public.course_nodes
          (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, display_order, is_published)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, true)
         ON CONFLICT (id) DO UPDATE SET
           parent_id = EXCLUDED.parent_id,
           title = EXCLUDED.title,
           slug = EXCLUDED.slug,
           node_type = EXCLUDED.node_type,
           depth = EXCLUDED.depth,
           path = EXCLUDED.path,
           description = EXCLUDED.description,
           display_order = EXCLUDED.display_order`,
        [
          resolvedId,
          courseId,
          resolvedParentId,
          '01_Reasoning_Ability',
          node.serial_number,
          node.slug,
          node.title,
          mappedType,
          node.depth,
          node.path,
          node.description,
          node.display_order || 0,
        ]
      );
      dbIdByPath.set(node.path, resolvedId);
      syncedNodes++;
    }
    console.log(`1. Synchronized ${syncedNodes} Reasoning folder nodes in public.course_nodes.`);

    // Standard Verbal Reasoning topic reference in public.topics
    const subjectId = '128c363b-a3a8-4780-841c-33543fe13a31';

    let totalQuestionsSynced = 0;

    const examMap: Record<string, string> = {
      upsc: 'e0000000-0000-0000-0000-000000000001',
      opsc: 'e0000000-0000-0000-0000-000000000002',
      ssc: 'e0000000-0000-0000-0000-000000000003',
      ibps: 'e0000000-0000-0000-0000-000000000004',
      rrb: 'e0000000-0000-0000-0000-000000000005',
    };

    type SyncableBundle = {
      nodeId: string;
      slug: string;
      title: string;
      path: string;
      serialNumber: string;
      lessonId: string;
      topicId: string;
      summary: string;
      sequences?: Array<{ id?: string; title?: string }>;
      tasks?: Array<{ id?: string; title?: string }>;
      practiceQuestions: Array<{
        id: string;
        question_text: string;
        difficulty: string;
        options: Array<{ id: string; option_text: string; option_order: number }>;
        correct_option_id: string;
        explanation: string;
        tags?: Array<{ name: string; slug: string }>;
      }>;
      pyqs: Array<{
        id: string;
        exam_name: string;
        year: number;
        question_text: string;
        options: Array<{ id: string; option_text: string }>;
        correct_option_id?: string;
        explanation?: string;
        tags?: Array<{ name: string; slug: string }>;
      }>;
    };

    async function syncSubtopicBundle(
      key: string,
      bundle: SyncableBundle,
      ensureTopicCourseNodeParentPath?: string,
      displayOrder = 1
    ) {
      const nodeId = dbIdByPath.get(bundle.path) || bundle.nodeId;

      if (ensureTopicCourseNodeParentPath) {
        const parentChapterId = dbIdByPath.get(ensureTopicCourseNodeParentPath);
        if (!parentChapterId) {
          throw new Error(`Missing chapter node in DB for path: ${ensureTopicCourseNodeParentPath}`);
        }
        await client.query(
          `INSERT INTO public.course_nodes
            (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, display_order, is_published)
           VALUES ($1, $2, $3, '01_Reasoning_Ability', $4, $5, $6, 'topic', 4, $7, $8, $9, true)
           ON CONFLICT (id) DO UPDATE SET
             parent_id = EXCLUDED.parent_id,
             title = EXCLUDED.title,
             description = EXCLUDED.description,
             display_order = EXCLUDED.display_order`,
          [nodeId, courseId, parentChapterId, bundle.serialNumber, bundle.slug, bundle.title, bundle.path, bundle.summary, displayOrder]
        );
        dbIdByPath.set(bundle.path, nodeId);
      }

      // Ensure 09_Practice_Questions and 10_Previous_Year_Questions unit children
      const units = [
        {
          id: deterministicUuid(`${bundle.path}/09_Practice_Questions`),
          serial: `${bundle.serialNumber}.09`,
          slug: '09_Practice_Questions',
          title: 'Practice Questions (Easy · Medium · Hard)',
          path: `${bundle.path}/09_Practice_Questions`,
          desc: `Graded practice sets for ${bundle.title}.`,
          order: 9,
        },
        {
          id: deterministicUuid(`${bundle.path}/10_Previous_Year_Questions`),
          serial: `${bundle.serialNumber}.10`,
          slug: '10_Previous_Year_Questions',
          title: 'Previous Year Questions',
          path: `${bundle.path}/10_Previous_Year_Questions`,
          desc: `Commission PYQs for ${bundle.title}.`,
          order: 10,
        },
      ];

      for (const u of units) {
        const unitId = dbIdByPath.get(u.path) || u.id;
        await client.query(
          `INSERT INTO public.course_nodes
            (id, course_id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, display_order, is_published)
           VALUES ($1, $2, $3, '01_Reasoning_Ability', $4, $5, $6, 'unit', 5, $7, $8, $9, true)
           ON CONFLICT (id) DO UPDATE SET
             title = EXCLUDED.title,
             description = EXCLUDED.description`,
          [unitId, courseId, nodeId, u.serial, u.slug, u.title, u.path, u.desc, u.order]
        );
      }

      await client.query(
        `INSERT INTO public.topics (id, subject_id, name, description)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name,
           description = EXCLUDED.description`,
        [bundle.topicId, subjectId, bundle.title, bundle.summary]
      );

      const lessonSlug = key.replace(/_/g, '-');
      await client.query(
        `INSERT INTO public.lessons (id, course_node_id, title, slug, summary, duration_minutes, difficulty, display_order, is_published)
         VALUES ($1, $2, $3, $4, $5, 20, 'medium', $6, true)
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           summary = EXCLUDED.summary`,
        [bundle.lessonId, nodeId, bundle.title, lessonSlug, bundle.summary, displayOrder]
      );

      const memId = deterministicUuid(`mem-${bundle.path}`);
      await client.query(
        `INSERT INTO public.memory_maps (id, course_node_id, lesson_id, title, description, graph_data, display_order, is_published)
         VALUES ($1, $2, $3, $4, $5, $6, 1, true)
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           graph_data = EXCLUDED.graph_data`,
        [
          memId,
          nodeId,
          bundle.lessonId,
          `${bundle.title} Key Concepts`,
          bundle.summary,
          JSON.stringify({ root: { id: 'root', label: bundle.title, description: bundle.summary }, branches: [] }),
        ]
      );

      // Sync interactive lesson sequences & tasks into lesson_sections and lesson_blocks
      if (bundle.sequences && bundle.sequences.length > 0) {
        const seqSectionId = deterministicUuid(`sec-concept-${bundle.lessonId}`);
        await client.query(
          `INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order, is_published)
           VALUES ($1, $2, 'concept_explanation', $3, 1, true)
           ON CONFLICT (lesson_id, section_type) DO UPDATE SET
             title = EXCLUDED.title`,
          [seqSectionId, bundle.lessonId, `${bundle.title} Concepts & Models`]
        );
        const activeSeqSecRes = await client.query<{ id: string }>(
          `SELECT id FROM public.lesson_sections WHERE lesson_id = $1 AND section_type = 'concept_explanation'`,
          [bundle.lessonId]
        );
        const activeSeqSecId = activeSeqSecRes.rows[0]?.id || seqSectionId;
        const blockIds: string[] = [];
        const blockTitles: string[] = [];
        const blockPayloads: string[] = [];
        const blockOrders: number[] = [];
        for (let idx = 0; idx < bundle.sequences.length; idx++) {
          const seq = bundle.sequences[idx];
          blockIds.push(deterministicUuid(`blk-seq-${bundle.lessonId}-${idx}`));
          blockTitles.push(seq?.title || `Concept ${idx + 1}`);
          blockPayloads.push(JSON.stringify(seq));
          blockOrders.push(idx + 1);
        }
        await client.query(
          `INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order, is_published)
           SELECT u.id, $1::uuid, $2::uuid, 'logic_pattern', u.title, u.payload::jsonb, u.ord, true
           FROM unnest($3::uuid[], $4::text[], $5::text[], $6::int[]) AS u(id, title, payload, ord)
           ON CONFLICT (id) DO UPDATE SET
             title = EXCLUDED.title,
             payload = EXCLUDED.payload,
             display_order = EXCLUDED.display_order`,
          [activeSeqSecId, bundle.lessonId, blockIds, blockTitles, blockPayloads, blockOrders]
        );
      }

      if (bundle.tasks && bundle.tasks.length > 0) {
        const taskSectionId = deterministicUuid(`sec-task-${bundle.lessonId}`);
        await client.query(
          `INSERT INTO public.lesson_sections (id, lesson_id, section_type, title, display_order, is_published)
           VALUES ($1, $2, 'concept_based_practice', $3, 2, true)
           ON CONFLICT (lesson_id, section_type) DO UPDATE SET
             title = EXCLUDED.title`,
          [taskSectionId, bundle.lessonId, `${bundle.title} Interactive Tasks`]
        );
        const activeTaskSecRes = await client.query<{ id: string }>(
          `SELECT id FROM public.lesson_sections WHERE lesson_id = $1 AND section_type = 'concept_based_practice'`,
          [bundle.lessonId]
        );
        const activeTaskSecId = activeTaskSecRes.rows[0]?.id || taskSectionId;
        const blockIds: string[] = [];
        const blockTitles: string[] = [];
        const blockPayloads: string[] = [];
        const blockOrders: number[] = [];
        for (let idx = 0; idx < bundle.tasks.length; idx++) {
          const task = bundle.tasks[idx];
          blockIds.push(deterministicUuid(`blk-task-${bundle.lessonId}-${idx}`));
          blockTitles.push(task?.title || `Task ${idx + 1}`);
          blockPayloads.push(JSON.stringify(task));
          blockOrders.push(idx + 1);
        }
        await client.query(
          `INSERT INTO public.lesson_blocks (id, section_id, lesson_id, block_type, title, payload, display_order, is_published)
           SELECT u.id, $1::uuid, $2::uuid, 'practice_embed', u.title, u.payload::jsonb, u.ord, true
           FROM unnest($3::uuid[], $4::text[], $5::text[], $6::int[]) AS u(id, title, payload, ord)
           ON CONFLICT (id) DO UPDATE SET
             title = EXCLUDED.title,
             payload = EXCLUDED.payload,
             display_order = EXCLUDED.display_order`,
          [activeTaskSecId, bundle.lessonId, blockIds, blockTitles, blockPayloads, blockOrders]
        );
      }

      // Collect batch arrays for all practice questions & PYQs in this bundle
      const qIds: string[] = [];
      const qTexts: string[] = [];
      const qDiffs: string[] = [];
      const qIsPyqs: boolean[] = [];
      const qYears: Array<number | null> = [];
      const qExamIds: Array<string | null> = [];

      const optIds: string[] = [];
      const optQIds: string[] = [];
      const optTexts: string[] = [];
      const optOrders: number[] = [];

      const ansIds: string[] = [];
      const ansQIds: string[] = [];
      const ansOptIds: string[] = [];

      const explIds: string[] = [];
      const explQIds: string[] = [];
      const explTexts: string[] = [];

      const tagSlugToMeta = new Map<string, { name: string; type: string }>();
      const tagMapPairs: Array<{ qId: string; slug: string }> = [];

      for (const q of bundle.practiceQuestions) {
        const qUuid = deterministicUuid(`q-${q.id}`);
        qIds.push(qUuid);
        qTexts.push(q.question_text);
        qDiffs.push(q.difficulty);
        qIsPyqs.push(false);
        qYears.push(null);
        qExamIds.push(null);

        let correctOptUuid = '';
        for (const opt of q.options) {
          const optUuid = deterministicUuid(`opt-${q.id}-${opt.option_order}`);
          optIds.push(optUuid);
          optQIds.push(qUuid);
          optTexts.push(opt.option_text);
          optOrders.push(opt.option_order);
          if (opt.id === q.correct_option_id) correctOptUuid = optUuid;
        }

        ansIds.push(deterministicUuid(`ans-${q.id}`));
        ansQIds.push(qUuid);
        ansOptIds.push(correctOptUuid);

        explIds.push(deterministicUuid(`expl-${q.id}`));
        explQIds.push(qUuid);
        explTexts.push(q.explanation);

        for (const t of q.tags || []) {
          if (!tagSlugToMeta.has(t.slug)) {
            tagSlugToMeta.set(t.slug, { name: t.name, type: inferTagType(t.slug) });
          }
          tagMapPairs.push({ qId: qUuid, slug: t.slug });
        }
        totalQuestionsSynced++;
      }

      for (const pyq of bundle.pyqs) {
        const qUuid = deterministicUuid(`q-${pyq.id}`);
        const examLower = pyq.exam_name.toLowerCase();
        let pyqExamId: string | null = null;
        for (const [k, exId] of Object.entries(examMap)) {
          if (examLower.includes(k)) {
            pyqExamId = exId;
            break;
          }
        }
        qIds.push(qUuid);
        qTexts.push(pyq.question_text);
        qDiffs.push('medium');
        qIsPyqs.push(true);
        qYears.push(pyq.year);
        qExamIds.push(pyqExamId);

        let correctOptUuid = '';
        for (let oIdx = 0; oIdx < pyq.options.length; oIdx++) {
          const opt = pyq.options[oIdx]!;
          const optUuid = deterministicUuid(`opt-${pyq.id}-${oIdx + 1}`);
          optIds.push(optUuid);
          optQIds.push(qUuid);
          optTexts.push(opt.option_text);
          optOrders.push(oIdx + 1);
          if (opt.id === pyq.correct_option_id) correctOptUuid = optUuid;
        }

        ansIds.push(deterministicUuid(`ans-${pyq.id}`));
        ansQIds.push(qUuid);
        ansOptIds.push(correctOptUuid);

        explIds.push(deterministicUuid(`expl-${pyq.id}`));
        explQIds.push(qUuid);
        explTexts.push(pyq.explanation || '');

        for (const t of pyq.tags || []) {
          if (!tagSlugToMeta.has(t.slug)) {
            tagSlugToMeta.set(t.slug, { name: t.name, type: inferTagType(t.slug) });
          }
          tagMapPairs.push({ qId: qUuid, slug: t.slug });
        }
        totalQuestionsSynced++;
      }

      if (qIds.length > 0) {
        await client.query(
          `INSERT INTO public.questions (id, topic_id, course_node_id, lesson_id, question_text, question_type, difficulty, marks, negative_marks, language, status, is_pyq, pyq_year, pyq_exam_id)
           SELECT u.id, $1::uuid, $2::uuid, $3::uuid, u.qtext, 'single_choice', u.diff, 1.0, 0.25, 'en', 'published', u.is_pyq, u.pyq_year, u.pyq_exam_id
           FROM unnest($4::uuid[], $5::text[], $6::text[], $7::boolean[], $8::int[], $9::uuid[]) AS u(id, qtext, diff, is_pyq, pyq_year, pyq_exam_id)
           ON CONFLICT (id) DO UPDATE SET
             question_text = EXCLUDED.question_text,
             difficulty = EXCLUDED.difficulty,
             pyq_year = EXCLUDED.pyq_year,
             pyq_exam_id = EXCLUDED.pyq_exam_id`,
          [bundle.topicId, nodeId, bundle.lessonId, qIds, qTexts, qDiffs, qIsPyqs, qYears, qExamIds]
        );

        await client.query(
          `INSERT INTO public.question_options (id, question_id, option_text, option_order)
           SELECT u.id, u.qid, u.otext, u.oord
           FROM unnest($1::uuid[], $2::uuid[], $3::text[], $4::int[]) AS u(id, qid, otext, oord)
           ON CONFLICT (id) DO UPDATE SET option_text = EXCLUDED.option_text`,
          [optIds, optQIds, optTexts, optOrders]
        );

        await client.query(
          `INSERT INTO public.question_answers (id, question_id, correct_option_id)
           SELECT u.id, u.qid, u.coid
           FROM unnest($1::uuid[], $2::uuid[], $3::uuid[]) AS u(id, qid, coid)
           ON CONFLICT (id) DO UPDATE SET correct_option_id = EXCLUDED.correct_option_id`,
          [ansIds, ansQIds, ansOptIds]
        );

        await client.query(
          `INSERT INTO public.question_explanations (id, question_id, explanation)
           SELECT u.id, u.qid, u.expl
           FROM unnest($1::uuid[], $2::uuid[], $3::text[]) AS u(id, qid, expl)
           ON CONFLICT (id) DO UPDATE SET explanation = EXCLUDED.explanation`,
          [explIds, explQIds, explTexts]
        );

        const uniqueSlugs = Array.from(tagSlugToMeta.keys());
        if (uniqueSlugs.length > 0) {
          const uniqueNames = uniqueSlugs.map((s) => tagSlugToMeta.get(s)!.name);
          const uniqueTypes = uniqueSlugs.map((s) => tagSlugToMeta.get(s)!.type);
          const tagRes = await client.query<{ id: string; slug: string }>(
            `INSERT INTO public.question_tags (name, slug, tag_type)
             SELECT u.name, u.slug, u.ttype
             FROM unnest($1::text[], $2::text[], $3::text[]) AS u(name, slug, ttype)
             ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
             RETURNING id, slug`,
            [uniqueNames, uniqueSlugs, uniqueTypes]
          );
          const slugToId = new Map(tagRes.rows.map((r) => [r.slug, r.id]));
          const mapQIds: string[] = [];
          const mapTagIds: string[] = [];
          for (const pair of tagMapPairs) {
            const tid = slugToId.get(pair.slug);
            if (tid) {
              mapQIds.push(pair.qId);
              mapTagIds.push(tid);
            }
          }
          if (mapQIds.length > 0) {
            await client.query(
              `INSERT INTO public.question_tag_mapping (question_id, tag_id)
               SELECT u.qid, u.tid
               FROM unnest($1::uuid[], $2::uuid[]) AS u(qid, tid)
               ON CONFLICT (question_id, tag_id) DO NOTHING`,
              [mapQIds, mapTagIds]
            );
          }
        }
      }

      console.log(`  Synced ${bundle.title}: ${bundle.practiceQuestions.length} practice + ${bundle.pyqs.length} PYQs`);
    }

    // 2. Sync Analogy subtopics (Number, Alphabet, Semantic, Functional)
    for (const [key, bundle] of Object.entries(ANALOGY_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(key, bundle);
    }

    // 3. Sync Classification (Word, Number, Alphabet, Semantic, Pair & Triplet)
    let clsOrder = 1;
    for (const [key, bundle] of Object.entries(CLASSIFICATION_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Classification',
        clsOrder++
      );
    }

    // 4. Sync Series Completion (Number, Alphabet, Alphanumeric, Continuous Pattern, Wrong Term)
    let serOrder = 1;
    for (const [key, bundle] of Object.entries(SERIES_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Series_Completion',
        serOrder++
      );
    }

    // 5. Sync Coding-Decoding (Letter Shifting, Opposite/Position, Number/Symbol, Substitution, Conditional/Matrix)
    let cdOrder = 1;
    for (const [key, bundle] of Object.entries(CODING_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Coding_Decoding',
        cdOrder++
      );
    }

    // 6. Sync Alphabet Test (Alphabetical Order & Dictionary, Letter Position & Midway, Letter Pair & Gap, Reverse & Half-Flip, Word Formation & Scrambling)
    let alphaOrder = 1;
    for (const [key, bundle] of Object.entries(ALPHABET_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Alphabet_Test',
        alphaOrder++
      );
    }

    // 7. Sync Word Formation (Can/Cannot Form, Selected Letter, Jumbled Anagrams, Prefix/Suffix, Word Chains)
    let wfOrder = 1;
    for (const [key, bundle] of Object.entries(WORD_FORMATION_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Word_Formation',
        wfOrder++
      );
    }

    // 8. Sync Dictionary Order (Standard A-Z, Reverse Z-A, Prefix Ties, Word/Sentence Reordering, Conditional Transforms)
    let doOrder = 1;
    for (const [key, bundle] of Object.entries(DICTIONARY_ORDER_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Dictionary_Order',
        doOrder++
      );
    }

    // 9. Sync Mathematical Operations (Symbol Substitution, Sign/Number Interchange, Equation Balancing, Coded Inequalities, Custom Operators)
    let moOrder = 1;
    for (const [key, bundle] of Object.entries(MATH_OPS_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Mathematical_Operations',
        moOrder++
      );
    }

    // 10. Sync Blood Relations (Pointing & Introducing, Coded Relations, Family Tree Puzzles, Paternal/Maternal & In-Laws, Professions)
    let brOrder = 1;
    for (const [key, bundle] of Object.entries(BLOOD_RELATIONS_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Blood_Relations',
        brOrder++
      );
    }

    // 11. Sync Direction Distance (Cardinal Paths, Angular/Clock, Shadows, Coded Grids, Reverse & Yoga)
    let ddOrder = 1;
    for (const [key, bundle] of Object.entries(DIRECTION_DISTANCE_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Direction_Distance',
        ddOrder++
      );
    }

    // 12. Sync Ranking Order (Single-Person Rank, Overlap Max/Min, Interchange Shifts, Comparative Height/Marks, Ratio Rows)
    let roOrder = 1;
    for (const [key, bundle] of Object.entries(RANKING_ORDER_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Ranking_Order',
        roOrder++
      );
    }

    // 13. Sync Logical Sequence (Spatial Hierarchy, Manufacturing Lifecycles, Bio/Legal Stages, Scales, Conditional Chains)
    let lsOrder = 1;
    for (const [key, bundle] of Object.entries(LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/01_Verbal_Reasoning/Logical_Sequence',
        lsOrder++
      );
    }

    // 14. Sync Syllogism (Categorical Venn, Either-Or Pairs, Possibility & Modals, Only/Only-a-Few, Reverse & 3-Statement)
    let sylOrder = 1;
    for (const [key, bundle] of Object.entries(SYLLOGISM_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism',
        sylOrder++
      );
    }

    // 15. Sync Inequality (Direct Priority, Comma Bridges, Either-Or Pairs, Coded Magic Box, Missing Symbols & Reverse)
    let ineqOrder = 1;
    for (const [key, bundle] of Object.entries(INEQUALITY_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Inequality',
        ineqOrder++
      );
    }

    // 16. Sync Venn Diagram (Logical Topology, Reverse Mapping, Geometric Regions, Set Cardinality, Survey Caselets)
    let vdOrder = 1;
    for (const [key, bundle] of Object.entries(VENN_DIAGRAM_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Venn_Diagram',
        vdOrder++
      );
    }

    // 17. Sync Statement Conclusion (Direct Implication, Extreme Quantifiers, Policy Outcomes, Either-Or Contrasts, Multi-Premise Synthesis)
    let scOrder = 1;
    for (const [key, bundle] of Object.entries(STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Conclusion',
        scOrder++
      );
    }

    // 18. Sync Statement Assumption (Negation Test, Ads & Warnings, Policies & Decisions, Extreme/Restatement Rejection, CSAT Passages)
    let saOrder = 1;
    for (const [key, bundle] of Object.entries(STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Assumption',
        saOrder++
      );
    }

    // 19. Sync Statement Argument (Fundamentals, Policy Trade-Offs, Weak Fallacies, Proportionality, Mains Systemic Debates)
    let sargOrder = 1;
    for (const [key, bundle] of Object.entries(STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Argument',
        sargOrder++
      );
    }

    // 20. Sync Statement Inference (Fact Grounding, 4-Way Truth Scales, Quant Trends, Scope & Conditionals, CSAT Synthesis)
    let sinfOrder = 1;
    for (const [key, bundle] of Object.entries(STATEMENT_INFERENCE_SUBTOPIC_BUNDLES)) {
      await syncSubtopicBundle(
        key,
        bundle,
        '01_Reasoning_Ability/02_Logical_Reasoning/Statement_Inference',
        sinfOrder++
      );
    }

    await client.query('COMMIT');
    console.log(`SUCCESS: Recovered Reasoning folder tree (${syncedNodes} nodes) and synced ${totalQuestionsSynced} questions across Analogy, Classification, Series Completion, Coding-Decoding, Alphabet Test, Word Formation, Dictionary Order, Mathematical Operations, Blood Relations, Direction Distance, Ranking Order, Logical Sequence, Syllogism, Inequality, Venn Diagram, Statement Conclusion, Statement Assumption, Statement Argument & Statement Inference.`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration rolled back due to error:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
