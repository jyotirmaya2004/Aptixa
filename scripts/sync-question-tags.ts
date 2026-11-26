import fs from 'node:fs';
import path from 'node:path';
import { Client } from 'pg';
import { formatTagName, inferTagType, normalizeTagSlug } from '../src/lib/question-bank/tags';

interface QuestionRow {
  id: string;
  question_text: string;
  question_type: string;
  is_pyq: boolean | null;
  pyq_year: number | null;
  topic_name: string | null;
  subject_name: string | null;
  subject_slug: string | null;
  course_node_path: string | null;
  exam_name: string | null;
}

function deriveTagsForQuestion(q: QuestionRow): string[] {
  const tags = new Set<string>();
  const textLower = q.question_text.toLowerCase();
  const topicLower = (q.topic_name || '').toLowerCase();
  const subjectLower = (q.subject_name || '').toLowerCase();
  const pathLower = (q.course_node_path || '').toLowerCase();

  // 1. Subject tag
  if (q.subject_slug) {
    const subjSlugMap: Record<string, string> = {
      quantitative: 'quantitative-aptitude',
      logical: 'reasoning-ability',
      verbal: 'verbal-ability',
      di: 'data-interpretation',
      technical: 'cs-tech-aptitude',
    };
    tags.add(subjSlugMap[q.subject_slug] || normalizeTagSlug(q.subject_slug));
  } else if (subjectLower) {
    tags.add(normalizeTagSlug(subjectLower));
  }

  // 2. Topic tag
  if (q.topic_name) {
    const tSlug = normalizeTagSlug(q.topic_name);
    if (tSlug) tags.add(tSlug);
  }

  // 3. Course node path tags
  if (pathLower.includes('analogy') || topicLower.includes('analogy')) {
    tags.add('analogy');
    tags.add('word-analogy');
    tags.add('analogy-format');
    tags.add('reasoning-ability');
  }
  if (pathLower.includes('syllogism') || topicLower.includes('syllogism')) {
    tags.add('syllogism');
    tags.add('reasoning-ability');
  }
  if (pathLower.includes('train') || topicLower.includes('train')) {
    tags.add('trains');
    tags.add('speed-and-distance');
    tags.add('quantitative-aptitude');
  }
  if (pathLower.includes('indus_valley') || pathLower.includes('town_planning') || textLower.includes('dholavira')) {
    tags.add('indus-valley-civilization');
    tags.add('town-planning');
    tags.add('ancient-history');
    tags.add('history');
  }
  if (pathLower.includes('subject_verb') || topicLower.includes('sentence correction')) {
    tags.add('subject-verb-agreement');
    tags.add('grammar');
    tags.add('verbal-ability');
  }

  // 4. Cross-domain content tagging (e.g. Country & Capital in Analogy format -> visible in Geography & Analogy)
  if (
    /\b(capital|country|currency|new delhi|tokyo|paris|canberra|ottawa|wellington|bangkok|vienna|cairo|nairobi|berlin|bern|taka|yen)\b/i.test(
      textLower
    )
  ) {
    tags.add('geography');
    tags.add('world-geography');
    tags.add('countries-and-capitals');
    if (/\b(currency|taka|yen|rupee|dollar|euro)\b/i.test(textLower)) {
      tags.add('country-currency');
    }
  }

  if (/\b(thermometer|barometer|ammeter|odometer|seismograph|sphygmomanometer|hygrometer|anemometer|lactometer|microscope|stethoscope)\b/i.test(textLower)) {
    tags.add('instruments-and-measurements');
    tags.add('general-science');
  }

  if (/\b(ohm|pascal|ampere|joule|watt|newton|kelvin|candela)\b/i.test(textLower)) {
    tags.add('si-units');
    tags.add('general-science');
  }

  if (/\b(malaria|dengue|anopheles|aedes|cataract|jaundice|vaccine|epidemic)\b/i.test(textLower)) {
    tags.add('diseases-and-vectors');
    tags.add('general-science');
  }

  if (/\b(entomology|dendrology|ornithology|mycology|paleontology|ichthyology|acoustics|optics)\b/i.test(textLower)) {
    tags.add('sciences-and-studies');
    tags.add('general-science');
  }

  if (/\b(scalpel|chisel|trowel|anvil|carpenter|surgeon|sculptor|blacksmith)\b/i.test(textLower)) {
    tags.add('tools-and-workers');
  }

  if (q.question_text.includes('::')) {
    tags.add('analogy');
    tags.add('analogy-format');
  }

  // 5. Question type & PYQ status
  if (q.question_type) {
    tags.add(normalizeTagSlug(q.question_type));
  }

  if (q.is_pyq) {
    tags.add('pyq');
    if (q.exam_name) {
      const exLower = q.exam_name.toLowerCase();
      if (exLower.includes('upsc')) tags.add('upsc');
      if (exLower.includes('ssc cgl')) tags.add('ssc-cgl');
      if (exLower.includes('ssc chsl')) tags.add('ssc-chsl');
      if (exLower.includes('rrb')) tags.add('rrb-ntpc');
      if (exLower.includes('ibps')) tags.add('ibps-po');
      if (exLower.includes('sbi')) tags.add('sbi-po');
      if (exLower.includes('opsc')) tags.add('opsc');
    }
  }

  return Array.from(tags).filter(Boolean);
}

async function run() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set.');
  }

  const useSsl = !connectionString.includes('127.0.0.1') && !connectionString.includes('localhost');
  const client = new Client({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });
  await client.connect();
  console.log('Connected to PostgreSQL.');

  try {
    // 1. Apply migration 012 DDL
    const migrationSql = fs.readFileSync(
      path.join(process.cwd(), 'supabase/migrations/012_question_tags_and_retrieval.sql'),
      'utf-8'
    );
    await client.query(migrationSql);
    console.log('Applied 012_question_tags_and_retrieval.sql.');

    // 2. Load all questions with their topic, subject, course_node, and exam metadata
    const { rows: questions } = await client.query<QuestionRow>(`
      SELECT
        q.id,
        q.question_text,
        q.question_type,
        q.is_pyq,
        q.pyq_year,
        t.name AS topic_name,
        s.name AS subject_name,
        s.slug AS subject_slug,
        cn.path AS course_node_path,
        ec.name AS exam_name
      FROM public.questions q
      LEFT JOIN public.topics t ON t.id = q.topic_id
      LEFT JOIN public.subjects s ON s.id = t.subject_id
      LEFT JOIN public.course_nodes cn ON cn.id = q.course_node_id
      LEFT JOIN public.exam_categories ec ON ec.id = q.pyq_exam_id
    `);

    console.log(`Loaded ${questions.length} questions from database. Computing tags...`);

    const allTagSlugs = new Set<string>();
    const questionTagPairs: Array<{ questionId: string; slug: string }> = [];

    for (const q of questions) {
      const slugs = deriveTagsForQuestion(q);
      for (const slug of slugs) {
        allTagSlugs.add(slug);
        questionTagPairs.push({ questionId: q.id, slug });
      }
    }

    // 3. Upsert all discovered tags in batches
    const tagValues = Array.from(allTagSlugs).map((slug) => ({
      name: formatTagName(slug),
      slug,
      tag_type: inferTagType(slug),
    }));

    for (const t of tagValues) {
      await client.query(
        `INSERT INTO public.question_tags (name, slug, tag_type)
         VALUES ($1, $2, $3)
         ON CONFLICT (slug) DO UPDATE SET tag_type = EXCLUDED.tag_type`,
        [t.name, t.slug, t.tag_type]
      );
    }

    const { rows: tagRows } = await client.query<{ id: string; slug: string }>(
      'SELECT id, slug FROM public.question_tags'
    );
    const slugToId = new Map<string, string>();
    for (const row of tagRows) {
      slugToId.set(row.slug, row.id);
    }

    // 4. Bulk insert question_tag_mapping in chunks
    const chunkSize = 500;
    let insertedMappings = 0;

    await client.query('BEGIN');
    for (let i = 0; i < questionTagPairs.length; i += chunkSize) {
      const chunk = questionTagPairs.slice(i, i + chunkSize);
      const qIds: string[] = [];
      const tIds: string[] = [];

      for (const pair of chunk) {
        const tagId = slugToId.get(pair.slug);
        if (tagId) {
          qIds.push(pair.questionId);
          tIds.push(tagId);
        }
      }

      if (qIds.length > 0) {
        await client.query(
          `INSERT INTO public.question_tag_mapping (question_id, tag_id)
           SELECT * FROM UNNEST($1::uuid[], $2::uuid[])
           ON CONFLICT (question_id, tag_id) DO NOTHING`,
          [qIds, tIds]
        );
        insertedMappings += qIds.length;
      }
    }
    await client.query('COMMIT');

    const { rows: finalTagCount } = await client.query('SELECT count(*) FROM public.question_tags');
    const { rows: finalMapCount } = await client.query('SELECT count(*) FROM public.question_tag_mapping');
    console.log(`Synced ${insertedMappings} tag mappings.`);
    console.log(`Total unique tags in DB: ${finalTagCount[0].count}`);
    console.log(`Total question_tag_mapping rows in DB: ${finalMapCount[0].count}`);
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    await client.end();
  }
}

run().catch((err) => {
  console.error('Tag sync failed:', err);
  process.exit(1);
});
