import {
  parseXlsxBuffer,
  parseCsvContent,
  parseJsonContent,
  validateImportRecords,
} from './parser';
import type {
  QuestionImportJob,
  ImportRow,
  ImportValidationResult,
  ParsedQuestionRecord,
} from '@/types/import';
import { createQuestion, getSubjects, getTopics } from '@/lib/question-bank/service';
import type { ManualQuestionInput } from '@/lib/validators/question';
import { readJsonStore, writeJsonStore } from '@/lib/json-store';

interface ImportStore {
  jobs: Record<string, QuestionImportJob>;
  rows: Record<string, ImportRow[]>;
}

const IMPORT_STORE_FILE = 'import_jobs.json';

async function getImportStore(): Promise<ImportStore> {
  return readJsonStore<ImportStore>(IMPORT_STORE_FILE, () => ({ jobs: {}, rows: {} }));
}

async function saveImportStore(store: ImportStore): Promise<void> {
  await writeJsonStore(IMPORT_STORE_FILE, store);
}

export async function stageImportFile(
  fileName: string,
  buffer: Buffer
): Promise<{
  job: QuestionImportJob;
  validation: ImportValidationResult;
}> {
  const ext = fileName.split('.').pop()?.toLowerCase();
  let records: ParsedQuestionRecord[] = [];

  if (ext === 'xlsx') {
    records = await parseXlsxBuffer(buffer);
  } else if (ext === 'csv') {
    records = parseCsvContent(buffer.toString('utf-8'));
  } else if (ext === 'json') {
    records = parseJsonContent(buffer.toString('utf-8'));
  } else {
    throw new Error(`Unsupported file type ".${ext}". Please upload .xlsx, .csv, or .json`);
  }

  const validation = validateImportRecords(records);
  const invalidSet = new Set(validation.invalidRecords);

  const jobId = crypto.randomUUID();
  const job: QuestionImportJob = {
    id: jobId,
    file_name: fileName,
    file_type: ext === 'csv' || ext === 'json' ? ext : 'xlsx',
    total_rows: records.length,
    successful_rows: validation.validRecords.length,
    failed_rows: validation.invalidRecords.length,
    status: 'staged',
    created_by: 'local',
    created_at: new Date().toISOString(),
  };

  const importRows: ImportRow[] = records.map((rec, index) => {
    const isInvalid = invalidSet.has(rec);
    return {
      id: crypto.randomUUID(),
      job_id: jobId,
      row_number: index + 1,
      payload: rec,
      validation_status: isInvalid ? 'invalid' : 'valid',
      error_message: rec.errors ? rec.errors.join('; ') : null,
      created_at: new Date().toISOString(),
    };
  });

  const store = await getImportStore();
  store.jobs[jobId] = job;
  store.rows[jobId] = importRows;
  await saveImportStore(store);

  return { job, validation };
}

export async function commitImportJob(
  jobId: string
): Promise<{
  success: boolean;
  importedCount: number;
  failedCount: number;
  errors: string[];
}> {
  const store = await getImportStore();
  const job = store.jobs[jobId];
  const rows = store.rows[jobId];

  if (!job || !rows) {
    throw new Error(`Import job "${jobId}" not found or expired.`);
  }

  const validRows = rows.filter((r) => r.validation_status === 'valid');
  const subjects = await getSubjects();
  const topics = await getTopics();

  let importedCount = 0;
  let failedCount = 0;
  const errors: string[] = [];

  for (const row of validRows) {
    const rec = row.payload;
    const q = rec.question;

    const matchedSubject = subjects.find(
      (s) => s.name.toLowerCase() === q.subject.toLowerCase() || s.slug === q.subject.toLowerCase()
    );

    const matchedTopic = topics.find(
      (t) =>
        t.name.toLowerCase() === q.topic.toLowerCase() &&
        (!matchedSubject || t.subject_id === matchedSubject.id)
    );

    if (!matchedSubject || !matchedTopic) {
      failedCount++;
      errors.push(
        `Row ${row.row_number}: Unknown subject "${q.subject}" or topic "${q.topic}".`
      );
      continue;
    }

    const correctKeys = new Set(rec.answers.map((a) => a.correct_option_key));

    const input: ManualQuestionInput = {
      subject_id: matchedSubject.id,
      topic_id: matchedTopic.id,
      question_text: q.question_text,
      question_type: q.question_type,
      difficulty: q.difficulty,
      marks: q.marks,
      negative_marks: q.negative_marks,
      language: q.language || 'en',
      status: 'approved',
      image_url: q.image_reference || null,
      options: rec.options.map((opt) => ({
        option_key: opt.option_key,
        option_text: opt.option_text,
        option_order: opt.option_order,
        is_correct: correctKeys.has(opt.option_key),
      })),
      explanation: q.explanation || 'Bulk imported derivation.',
      tags: q.tags || [],
      source_type: q.source_type || 'bulk_import',
      source_reference: q.source_reference || `Import Job ${job.file_name}`,
    };

    const res = await createQuestion(input);
    if (res.success) {
      importedCount++;
      row.validation_status = 'imported';
    } else {
      failedCount++;
      errors.push(`Row ${row.row_number}: ${res.error}`);
    }
  }

  job.status = failedCount > 0 && importedCount === 0 ? 'failed' : 'completed';
  job.successful_rows = importedCount;
  job.failed_rows = failedCount;
  await saveImportStore(store);

  return {
    success: importedCount > 0,
    importedCount,
    failedCount,
    errors,
  };
}

export async function getImportJob(jobId: string): Promise<{
  job: QuestionImportJob | null;
  rows: ImportRow[];
}> {
  const store = await getImportStore();
  return {
    job: store.jobs[jobId] || null,
    rows: store.rows[jobId] || [],
  };
}
