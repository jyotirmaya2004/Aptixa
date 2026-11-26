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

// In-memory jobs and rows store
const inMemoryImportStore = {
  jobs: new Map<string, QuestionImportJob>(),
  rows: new Map<string, ImportRow[]>(),
};

export async function stageImportFile(
  fileName: string,
  buffer: Buffer,
  userId: string = 'admin'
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

  const jobId = crypto.randomUUID();
  const job: QuestionImportJob = {
    id: jobId,
    file_name: fileName,
    file_type: ext === 'csv' || ext === 'json' ? ext : 'xlsx',
    total_rows: records.length,
    successful_rows: validation.validRecords.length,
    failed_rows: validation.invalidRecords.length,
    status: 'staged',
    created_by: userId,
    created_at: new Date().toISOString(),
  };

  const importRows: ImportRow[] = records.map((rec, index) => {
    const isInvalid = validation.invalidRecords.some(
      (inv) => inv.question.question_key === rec.question.question_key
    );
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

  inMemoryImportStore.jobs.set(jobId, job);
  inMemoryImportStore.rows.set(jobId, importRows);

  return { job, validation };
}

export async function commitImportJob(
  jobId: string,
  userId: string = 'admin'
): Promise<{
  success: boolean;
  importedCount: number;
  failedCount: number;
  errors: string[];
}> {
  const job = inMemoryImportStore.jobs.get(jobId);
  const rows = inMemoryImportStore.rows.get(jobId);

  if (!job || !rows) {
    throw new Error(`Import job "${jobId}" not found or expired.`);
  }

  const validRows = rows.filter((r) => r.validation_status === 'valid');
  const subjects = await getSubjects();
  const topics = await getTopics();

  const defaultSubject = subjects[0];
  const defaultTopic = topics[0];

  let importedCount = 0;
  let failedCount = 0;
  const errors: string[] = [];

  for (const row of validRows) {
    const rec = row.payload;
    const q = rec.question;

    // Resolve subject & topic
    const matchedSubject = subjects.find(
      (s) => s.name.toLowerCase() === q.subject.toLowerCase() || s.slug === q.subject.toLowerCase()
    ) || defaultSubject;

    const matchedTopic = topics.find(
      (t) => t.name.toLowerCase() === q.topic.toLowerCase()
    ) || defaultTopic;

    if (!matchedSubject || !matchedTopic) {
      failedCount++;
      errors.push(`Row ${row.row_number}: Unable to resolve subject/topic hierarchy.`);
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
      status: 'approved', // Bulk imports commit to approved state for staging review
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

    const res = await createQuestion(input, userId);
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

  return {
    success: importedCount > 0,
    importedCount,
    failedCount,
    errors,
  };
}

export function getImportJob(jobId: string): { job: QuestionImportJob; rows: ImportRow[] } | null {
  const job = inMemoryImportStore.jobs.get(jobId);
  const rows = inMemoryImportStore.rows.get(jobId) || [];
  if (!job) return null;
  return { job, rows };
}

export function generateErrorReportCsv(jobId: string): string {
  const data = getImportJob(jobId);
  if (!data) return 'Error: Job not found';

  const invalidRows = data.rows.filter((r) => r.validation_status === 'invalid');
  const headers = ['Row Number', 'Question Key', 'Question Text', 'Validation Error'];
  const csvLines = [headers.join(',')];

  for (const r of invalidRows) {
    const qKey = r.payload.question.question_key;
    const qText = `"${r.payload.question.question_text.replace(/"/g, '""')}"`;
    const errMsg = `"${(r.error_message || 'Validation failed').replace(/"/g, '""')}"`;
    csvLines.push([r.row_number, qKey, qText, errMsg].join(','));
  }

  return csvLines.join('\n');
}
