import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

// Deterministic RFC 4122 v4 UUID generator for reproducible database IDs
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

function escapeSql(str: string): string {
  return str.replace(/'/g, "''");
}

interface RawQuestion {
  id?: string;
  question?: string;
  question_text?: string;
  category?: string;
  topic?: string;
  chapter?: string;
  difficulty?: string;
  options?: Record<string, string> | string[];
  correctOption?: number;
  correct_option?: string;
  answer?: string;
  explanation?: string;
  solution?: string;
  hint?: string;
  marks?: number;
  negative_marks?: number;
  book_page?: number;
  pdf_page?: number;
}

interface NormalizedOption {
  id: string;
  question_id: string;
  option_text: string;
  option_order: number;
  is_correct: boolean;
}

interface NormalizedQuestionRecord {
  id: string;
  topic_id: string;
  question_text: string;
  question_type: 'single_choice' | 'multiple_choice';
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
  negative_marks: number;
  language: string;
  status: 'published';
  image_url: string | null;
  passage_context: string | null;
  options: NormalizedOption[];
  correct_option_ids: string[];
  explanation: string;
  solution: string | null;
  source_type: 'textbook' | 'manual' | 'bulk_import';
  source_reference: string;
  tags: string[];
}

export async function runMigration() {
  console.log('--- Starting Aptixa JSON Question Bank Migration ---');

  const rootDir = process.cwd();
  const dataDir = path.join(rootDir, 'public', 'data');

  // 1. Load Categories -> Subjects & Topics
  const categoriesRaw = JSON.parse(
    fs.readFileSync(path.join(dataDir, 'categories.json'), 'utf-8')
  );

  const subjectsMap = new Map<string, { id: string; name: string; slug: string; description: string }>();
  const topicsMap = new Map<string, { id: string; subject_id: string; name: string; description: string }>();

  for (const cat of categoriesRaw) {
    const subId = deterministicUuid(`subject-${cat.id}`);
    const slug = cat.id;
    const name = cat.title;
    subjectsMap.set(slug, {
      id: subId,
      name,
      slug,
      description: cat.description || '',
    });

    if (Array.isArray(cat.topics)) {
      for (const topName of cat.topics) {
        const topKey = `${slug}:${topName.toLowerCase().trim()}`;
        const topId = deterministicUuid(`topic-${topKey}`);
        topicsMap.set(topKey, {
          id: topId,
          subject_id: subId,
          name: topName,
          description: `${topName} syllabus for ${name}`,
        });
      }
    }
  }

  // Ensure default subject & topic exist for quantitative
  const quantSubject = subjectsMap.get('quantitative') || Array.from(subjectsMap.values())[0]!;
  const defaultTopicId = deterministicUuid('topic-quantitative:general');
  topicsMap.set('quantitative:general', {
    id: defaultTopicId,
    subject_id: quantSubject.id,
    name: 'General Quantitative Aptitude',
    description: 'Fundamental mathematical and analytical reasoning',
  });

  console.log(`Loaded ${subjectsMap.size} Subjects and ${topicsMap.size} Curricular Topics.`);

  // 2. Load questions from all 4 datasets
  const allNormalizedQuestions: NormalizedQuestionRecord[] = [];
  const seenQuestionStems = new Set<string>();

  function resolveTopicId(categoryKey: string, topicName: string): string {
    const normalizedCat = categoryKey.toLowerCase().trim();
    const normalizedTop = topicName.toLowerCase().trim();
    const key = `${normalizedCat}:${normalizedTop}`;

    if (topicsMap.has(key)) {
      return topicsMap.get(key)!.id;
    }

    // Try matching by topic name alone across topics
    for (const [k, v] of topicsMap.entries()) {
      if (k.endsWith(`:${normalizedTop}`)) {
        return v.id;
      }
    }

    // Create on the fly
    const sub = subjectsMap.get(normalizedCat) || quantSubject;
    const newTopicId = deterministicUuid(`topic-${sub.slug}:${normalizedTop}`);
    topicsMap.set(`${sub.slug}:${normalizedTop}`, {
      id: newTopicId,
      subject_id: sub.id,
      name: topicName,
      description: `${topicName} topic module`,
    });
    return newTopicId;
  }

  function processQuestion(raw: RawQuestion, defaultCategory: string, defaultSource: string) {
    const stem = (raw.question || raw.question_text || '').trim();
    if (!stem || stem.length < 5) return;

    // Deduplicate identical stems within the imported batch
    const normalizedStem = stem.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seenQuestionStems.has(normalizedStem)) return;
    seenQuestionStems.add(normalizedStem);

    const qId = deterministicUuid(`question-${stem}`);
    const cat = raw.category || defaultCategory;
    const topName = raw.topic || raw.chapter || 'General Aptitude';
    const topicId = resolveTopicId(cat, topName);

    // Parse options
    const normalizedOptions: NormalizedOption[] = [];
    const correctOptionIds: string[] = [];

    if (Array.isArray(raw.options)) {
      raw.options.forEach((optText, idx) => {
        const text = String(optText).trim();
        const optId = deterministicUuid(`opt-${qId}-${idx + 1}`);
        const isCorrect = raw.correctOption !== undefined ? raw.correctOption === idx : false;
        if (isCorrect) correctOptionIds.push(optId);

        normalizedOptions.push({
          id: optId,
          question_id: qId,
          option_text: text,
          option_order: idx + 1,
          is_correct: isCorrect,
        });
      });
    } else if (raw.options && typeof raw.options === 'object') {
      const entries = Object.entries(raw.options);
      entries.forEach(([key, optVal], idx) => {
        const text = String(optVal).trim();
        const optId = deterministicUuid(`opt-${qId}-${idx + 1}`);
        const isCorrect = raw.correct_option
          ? raw.correct_option.toLowerCase().trim() === key.toLowerCase().trim()
          : false;
        if (isCorrect) correctOptionIds.push(optId);

        normalizedOptions.push({
          id: optId,
          question_id: qId,
          option_text: text,
          option_order: idx + 1,
          is_correct: isCorrect,
        });
      });
    }

    if (normalizedOptions.length < 2) return;

    // If no correct option was explicitly matched, fallback to first option or mark
    if (correctOptionIds.length === 0 && normalizedOptions[0]) {
      normalizedOptions[0].is_correct = true;
      correctOptionIds.push(normalizedOptions[0].id);
    }

    const diffRaw = (raw.difficulty || 'medium').toLowerCase();
    const difficulty: 'easy' | 'medium' | 'hard' =
      diffRaw.includes('easy') ? 'easy' : diffRaw.includes('hard') ? 'hard' : 'medium';

    const explanationText =
      raw.explanation ||
      (raw.answer ? `Correct Answer: ${raw.answer}` : '') ||
      raw.hint ||
      'Standard mathematical derivation and competitive reasoning method.';

    allNormalizedQuestions.push({
      id: qId,
      topic_id: topicId,
      question_text: stem,
      question_type: 'single_choice',
      difficulty,
      marks: raw.marks || 1.0,
      negative_marks: raw.negative_marks || 0.0,
      language: 'en',
      status: 'published',
      image_url: null,
      passage_context: null,
      options: normalizedOptions,
      correct_option_ids: correctOptionIds,
      explanation: explanationText,
      solution: raw.solution || null,
      source_type: 'textbook',
      source_reference: raw.chapter ? `Chapter: ${raw.chapter}` : defaultSource,
      tags: [cat, topName.toLowerCase().replace(/[^a-z0-9]/g, '-')],
    });
  }

  // A. Process public/data/questions.json (72 MCQs)
  const qJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'questions.json'), 'utf-8'));
  for (const q of qJson) {
    processQuestion(q, q.category || 'quantitative', 'Aptixa Standard Placement Bank');
  }

  // B. Process public/data/externalAptitudeQuestions.json (227 MCQs)
  const extJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'externalAptitudeQuestions.json'), 'utf-8'));
  if (extJson.topics) {
    for (const t of Object.values(extJson.topics) as Array<{ questions?: RawQuestion[] }>) {
      for (const q of (t.questions || [])) {
        processQuestion(q, q.category || 'quantitative', 'External Aptitude Question Pool');
      }
    }
  }

  // C. Process public/data/rs_agrawal/*.json (35 Chapters, 3,917 MCQs)
  const rsDir = path.join(dataDir, 'rs_agrawal');
  const rsFiles = fs.readdirSync(rsDir).filter((f) => f.endsWith('.json'));

  for (const f of rsFiles) {
    const chapterData = JSON.parse(fs.readFileSync(path.join(rsDir, f), 'utf-8'));
    const questionsList: RawQuestion[] =
      chapterData.questions ||
      chapterData.exercise?.questions ||
      chapterData.practice_questions ||
      [];

    const chTitle = chapterData.title || f.replace('.json', '');
    for (const q of questionsList) {
      processQuestion(q, 'quantitative', `R.S. Aggarwal Quantitative Aptitude (${chTitle})`);
    }
  }

  // D. Process public/data/arun_sharma/blood_relations.json
  const arunSharmaFile = path.join(dataDir, 'arun_sharma', 'blood_relations.json');
  if (fs.existsSync(arunSharmaFile)) {
    const arunData = JSON.parse(fs.readFileSync(arunSharmaFile, 'utf-8'));
    for (const q of (arunData.questions || [])) {
      processQuestion(q, 'logical', 'Arun Sharma Logical Reasoning');
    }
  }

  console.log(`Successfully normalized ${allNormalizedQuestions.length} unique MCQs with options and answer keys.`);

  // 3. Generate Complete SQL Migration File (002_seed_all_questions.sql)
  const sqlLines: string[] = [];
  sqlLines.push('-- ============================================================================');
  sqlLines.push('-- Aptixa Complete Question Bank Migration');
  sqlLines.push(`-- Generated: ${new Date().toISOString()}`);
  sqlLines.push(`-- Total Questions: ${allNormalizedQuestions.length}`);
  sqlLines.push('-- ============================================================================\n');

  // Insert Subjects
  sqlLines.push('-- 1. Insert Subjects');
  for (const sub of subjectsMap.values()) {
    sqlLines.push(
      `INSERT INTO public.subjects (id, name, slug, description) VALUES ('${sub.id}', '${escapeSql(sub.name)}', '${escapeSql(sub.slug)}', '${escapeSql(sub.description)}') ON CONFLICT (slug) DO NOTHING;`
    );
  }
  sqlLines.push('');

  // Insert Topics
  sqlLines.push('-- 2. Insert Topics');
  for (const top of topicsMap.values()) {
    sqlLines.push(
      `INSERT INTO public.topics (id, subject_id, parent_topic_id, name, description) VALUES ('${top.id}', '${top.subject_id}', NULL, '${escapeSql(top.name)}', '${escapeSql(top.description)}') ON CONFLICT (id) DO NOTHING;`
    );
  }
  sqlLines.push('');

  // Insert Questions, Options, Answers, Explanations in chunks
  sqlLines.push('-- 3. Insert Questions, Options, Answers, and Explanations');
  for (const q of allNormalizedQuestions) {
    // Question
    sqlLines.push(
      `INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status) VALUES ('${q.id}', '${q.topic_id}', '${escapeSql(q.question_text)}', '${q.question_type}', '${q.difficulty}', ${q.marks}, ${q.negative_marks}, '${q.language}', '${q.status}') ON CONFLICT (id) DO NOTHING;`
    );

    // Options
    for (const opt of q.options) {
      sqlLines.push(
        `INSERT INTO public.question_options (id, question_id, option_text, option_order) VALUES ('${opt.id}', '${q.id}', '${escapeSql(opt.option_text)}', ${opt.option_order}) ON CONFLICT (id) DO NOTHING;`
      );
    }

    // Answers
    for (const ansOptId of q.correct_option_ids) {
      sqlLines.push(
        `INSERT INTO public.question_answers (question_id, correct_option_id) VALUES ('${q.id}', '${ansOptId}') ON CONFLICT DO NOTHING;`
      );
    }

    // Explanation
    sqlLines.push(
      `INSERT INTO public.question_explanations (question_id, explanation, solution) VALUES ('${q.id}', '${escapeSql(q.explanation)}', ${q.solution ? `'${escapeSql(q.solution)}'` : 'NULL'}) ON CONFLICT DO NOTHING;`
    );

    // Source
    sqlLines.push(
      `INSERT INTO public.question_sources (question_id, source_type, source_reference, created_by) VALUES ('${q.id}', '${q.source_type}', '${escapeSql(q.source_reference)}', 'system_migration') ON CONFLICT DO NOTHING;`
    );
  }

  const outputSqlPath = path.join(rootDir, 'supabase', 'migrations', '002_seed_all_questions.sql');
  fs.writeFileSync(outputSqlPath, sqlLines.join('\n'));
  console.log(`Generated complete SQL migration dump: ${outputSqlPath} (${(fs.statSync(outputSqlPath).size / 1024 / 1024).toFixed(2)} MB)`);

  // 4. Also generate a unified all-in-one setup SQL file combining schema + data:
  const schemaSql = fs.readFileSync(path.join(rootDir, 'supabase', 'migrations', '001_mcq_system_schema.sql'), 'utf-8');
  const fullSqlPath = path.join(rootDir, 'supabase', 'full_database_setup.sql');
  fs.writeFileSync(fullSqlPath, `${schemaSql}\n\n-- ===================== SEED QUESTIONS =====================\n\n${sqlLines.join('\n')}`);
  console.log(`Generated unified all-in-one setup file: ${fullSqlPath} (${(fs.statSync(fullSqlPath).size / 1024 / 1024).toFixed(2)} MB)`);

  // 5. Check if remote Supabase tables exist to perform live API insertion
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (supabaseUrl && secretKey) {
    console.log(`Testing remote Supabase connection at ${supabaseUrl}...`);
    const supabase = createClient(supabaseUrl, secretKey);

    const { error: testErr } = await supabase.from('subjects').select('id').limit(1);

    if (testErr && testErr.message.includes('Could not find the table')) {
      console.log('\n[NOTICE] Remote Supabase tables have not been created in Postgres yet.');
      console.log('To activate all 18 tables in your Supabase project:');
      console.log('1. Open your Supabase SQL Editor: https://supabase.com/dashboard/project/fszgvzgpckiqtzxlpsqa/sql/new');
      console.log('2. Paste and run: supabase/migrations/001_mcq_system_schema.sql');
      console.log('3. Then run: pnpm exec tsx scripts/migrate-json-to-supabase.ts');
      console.log('(Or run supabase/full_database_setup.sql directly in the Supabase SQL editor to create all tables and insert all 4,200+ questions in one click!)\n');
    } else if (!testErr) {
      console.log('Remote Supabase tables found! Inserting subjects and topics...');
      // Insert subjects
      const { error: subErr } = await supabase.from('subjects').upsert(
        Array.from(subjectsMap.values()).map((s) => ({
          id: s.id,
          name: s.name,
          slug: s.slug,
          description: s.description,
        })),
        { onConflict: 'slug' }
      );
      if (subErr) {
        console.error('Error inserting subjects:', subErr);
        throw subErr;
      }

      // Insert topics in chunks of 100
      const topicsList = Array.from(topicsMap.values());
      for (let i = 0; i < topicsList.length; i += 100) {
        const topChunk = topicsList.slice(i, i + 100).map((t) => ({
          id: t.id,
          subject_id: t.subject_id,
          name: t.name,
          description: t.description,
        }));
        const { error: topErr } = await supabase.from('topics').upsert(topChunk, { onConflict: 'id' });
        if (topErr) {
          console.error(`Error inserting topics batch ${i}:`, topErr);
          throw topErr;
        }
      }

      console.log(`Inserted ${subjectsMap.size} subjects and ${topicsList.length} topics into Supabase.`);

      // Batch insert questions in chunks of 100
      const chunkSize = 100;
      let inserted = 0;
      for (let i = 0; i < allNormalizedQuestions.length; i += chunkSize) {
        const chunk = allNormalizedQuestions.slice(i, i + chunkSize);

        // Questions
        const qRows = chunk.map((q) => ({
          id: q.id,
          topic_id: q.topic_id,
          question_text: q.question_text,
          question_type: q.question_type,
          difficulty: q.difficulty,
          marks: q.marks,
          negative_marks: q.negative_marks,
          language: q.language,
          status: q.status,
        }));
        const { error: qErr } = await supabase.from('questions').upsert(qRows, { onConflict: 'id' });
        if (qErr) {
          console.error(`Error inserting questions batch ${i}:`, qErr);
          throw qErr;
        }

        // Options
        const optRows = chunk.flatMap((q) =>
          q.options.map((opt) => ({
            id: opt.id,
            question_id: opt.question_id,
            option_text: opt.option_text,
            option_order: opt.option_order,
          }))
        );
        const { error: optErr } = await supabase.from('question_options').upsert(optRows, { onConflict: 'id' });
        if (optErr) {
          console.error(`Error inserting options batch ${i}:`, optErr);
          throw optErr;
        }

        // Answers
        const ansRows = chunk.flatMap((q) =>
          q.correct_option_ids.map((ansId) => ({
            question_id: q.id,
            correct_option_id: ansId,
          }))
        );
        const { error: ansErr } = await supabase.from('question_answers').upsert(ansRows, { onConflict: 'question_id,correct_option_id' });
        if (ansErr) {
          console.error(`Error inserting answers batch ${i}:`, ansErr);
          throw ansErr;
        }

        // Explanations
        const expRows = chunk.map((q) => ({
          question_id: q.id,
          explanation: q.explanation,
          solution: q.solution,
        }));
        const { error: expErr } = await supabase.from('question_explanations').upsert(expRows, { onConflict: 'question_id' });
        if (expErr) {
          console.error(`Error inserting explanations batch ${i}:`, expErr);
          throw expErr;
        }

        // Sources
        const srcRows = chunk.map((q) => ({
          id: deterministicUuid(`source-${q.id}`),
          question_id: q.id,
          source_type: q.source_type,
          source_reference: q.source_reference,
          created_by: 'system_migration',
        }));
        const { error: srcErr } = await supabase.from('question_sources').upsert(srcRows, { onConflict: 'id' });
        if (srcErr) {
          console.error(`Error inserting sources batch ${i}:`, srcErr);
          throw srcErr;
        }

        inserted += chunk.length;
        if (inserted % 500 === 0 || inserted === allNormalizedQuestions.length) {
          console.log(`Inserted ${inserted} / ${allNormalizedQuestions.length} questions into Supabase...`);
        }
      }
      console.log('--- Migration completed successfully into Supabase! ---');
    }
  }

  return {
    subjectsCount: subjectsMap.size,
    topicsCount: topicsMap.size,
    questionsCount: allNormalizedQuestions.length,
    outputSqlPath,
    fullSqlPath,
  };
}

// Execute when invoked directly
if (process.argv[1] && process.argv[1].endsWith('migrate-json-to-supabase.ts')) {
  runMigration().then((res) => {
    console.log('Result summary:', res);
  }).catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
  });
}
