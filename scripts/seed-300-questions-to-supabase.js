import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase URL or Service Role Key in environment.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function run() {
  console.log('Reading 300 questions from JSON...');
  const jsonPath = path.join(process.cwd(), 'scripts', 'questions_data', 'all_300_questions.json');
  const questionsData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  console.log(`Loaded ${questionsData.length} questions.`);

  const { count: initialCount } = await supabase.from('questions').select('id', { count: 'exact', head: true });
  console.log(`Current questions in database: ${initialCount}`);

  const questionsToInsert = [];
  const optionsToInsert = [];
  const answersToInsert = [];
  const explanationsToInsert = [];
  const sourcesToInsert = [];

  for (const q of questionsData) {
    const questionId = crypto.randomUUID();
    questionsToInsert.push({
      id: questionId,
      topic_id: q.topic_id,
      question_text: q.question_text,
      question_type: 'single_choice',
      difficulty: q.difficulty,
      marks: q.marks,
      negative_marks: q.negative_marks,
      language: 'en',
      status: 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    const optionIds = [];
    for (let i = 0; i < q.options.length; i++) {
      const optId = crypto.randomUUID();
      optionIds.push(optId);
      optionsToInsert.push({
        id: optId,
        question_id: questionId,
        option_text: q.options[i],
        option_order: i + 1,
      });
    }

    const correctOptId = optionIds[q.correct_idx];
    answersToInsert.push({
      id: crypto.randomUUID(),
      question_id: questionId,
      correct_option_id: correctOptId,
    });

    explanationsToInsert.push({
      id: crypto.randomUUID(),
      question_id: questionId,
      explanation: q.explanation,
      solution: q.solution,
    });

    sourcesToInsert.push({
      id: crypto.randomUUID(),
      question_id: questionId,
      source_type: 'curriculum',
      source_reference: 'Aptixa Curricular Lessons — Master Assessment Series 2026',
      created_by: 'system_editorial',
    });
  }

  const BATCH_SIZE = 50;

  console.log(`Inserting ${questionsToInsert.length} questions in batches of ${BATCH_SIZE}...`);
  for (let i = 0; i < questionsToInsert.length; i += BATCH_SIZE) {
    const chunk = questionsToInsert.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('questions').insert(chunk);
    if (error) {
      console.error(`Error inserting questions batch ${i}:`, error);
      throw error;
    }
  }

  console.log(`Inserting ${optionsToInsert.length} options in batches of ${BATCH_SIZE * 2}...`);
  for (let i = 0; i < optionsToInsert.length; i += BATCH_SIZE * 2) {
    const chunk = optionsToInsert.slice(i, i + BATCH_SIZE * 2);
    const { error } = await supabase.from('question_options').insert(chunk);
    if (error) {
      console.error(`Error inserting options batch ${i}:`, error);
      throw error;
    }
  }

  console.log(`Inserting ${answersToInsert.length} answers...`);
  for (let i = 0; i < answersToInsert.length; i += BATCH_SIZE) {
    const chunk = answersToInsert.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('question_answers').insert(chunk);
    if (error) {
      console.error(`Error inserting answers batch ${i}:`, error);
      throw error;
    }
  }

  console.log(`Inserting ${explanationsToInsert.length} explanations...`);
  for (let i = 0; i < explanationsToInsert.length; i += BATCH_SIZE) {
    const chunk = explanationsToInsert.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('question_explanations').insert(chunk);
    if (error) {
      console.error(`Error inserting explanations batch ${i}:`, error);
      throw error;
    }
  }

  console.log(`Inserting ${sourcesToInsert.length} sources...`);
  for (let i = 0; i < sourcesToInsert.length; i += BATCH_SIZE) {
    const chunk = sourcesToInsert.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('question_sources').insert(chunk);
    if (error) {
      console.error(`Error inserting sources batch ${i}:`, error);
      throw error;
    }
  }

  const { count: finalCount } = await supabase.from('questions').select('id', { count: 'exact', head: true });
  console.log(`Successfully completed! Questions in database: ${finalCount} (Added ${finalCount - initialCount})`);
}

run().catch((err) => {
  console.error('Failed to seed questions:', err);
  process.exit(1);
});
