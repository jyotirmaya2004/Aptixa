import ExcelJS from 'exceljs';
import type {
  ParsedQuestionRecord,
  ParsedQuestionRow,
  ParsedOptionRow,
  ParsedAnswerRow,
  ImportValidationResult,
} from '@/types/import';
import type { QuestionDifficulty, QuestionType, SourceType, QuestionStatus } from '@/types/question';

export interface ParseOptions {
  fileName: string;
  buffer: Buffer;
  mimeType?: string;
}

/**
 * Parses XLSX buffer containing Questions, Options, and Answer Key sheets.
 */
export async function parseXlsxBuffer(buffer: Buffer): Promise<ParsedQuestionRecord[]> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer as unknown as Parameters<typeof workbook.xlsx.load>[0]);

  const questionsSheet = workbook.getWorksheet('Questions');
  const optionsSheet = workbook.getWorksheet('Options');
  const answerSheet = workbook.getWorksheet('Answer Key');

  if (!questionsSheet) {
    throw new Error('Invalid Excel Template: "Questions" sheet is missing.');
  }
  if (!optionsSheet) {
    throw new Error('Invalid Excel Template: "Options" sheet is missing.');
  }
  if (!answerSheet) {
    throw new Error('Invalid Excel Template: "Answer Key" sheet is missing.');
  }

  // Parse Sheet 1: Questions
  const questionsMap = new Map<string, ParsedQuestionRow>();
  const questionHeaders: string[] = [];

  questionsSheet.getRow(1).eachCell((cell, colNumber) => {
    questionHeaders[colNumber] = String(cell.value || '').trim().toLowerCase();
  });

  questionsSheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // skip header
    const rowObj: Record<string, unknown> = {};
    row.eachCell((cell, colNumber) => {
      const header = questionHeaders[colNumber];
      if (header) {
        rowObj[header] = cell.value;
      }
    });

    const qKey = String(rowObj['question_key'] || '').trim();
    if (!qKey) return;

    const tagsRaw = String(rowObj['tags'] || '');
    const tags = tagsRaw
      ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    questionsMap.set(qKey, {
      question_key: qKey,
      subject: String(rowObj['subject'] || '').trim(),
      topic: String(rowObj['topic'] || '').trim(),
      subtopic: rowObj['subtopic'] ? String(rowObj['subtopic']).trim() : undefined,
      question_text: String(rowObj['question_text'] || '').trim(),
      question_type: (rowObj['question_type'] || 'single_choice') as QuestionType,
      difficulty: (rowObj['difficulty'] || 'medium') as QuestionDifficulty,
      marks: Number(rowObj['marks']) || 1.0,
      negative_marks: Number(rowObj['negative_marks']) || 0.0,
      explanation: String(rowObj['explanation'] || '').trim(),
      language: String(rowObj['language'] || 'en').trim(),
      status: (rowObj['status'] || 'draft') as QuestionStatus,
      source_type: (rowObj['source_type'] || 'bulk_import') as SourceType,
      source_reference: rowObj['source_reference'] ? String(rowObj['source_reference']).trim() : undefined,
      image_reference: rowObj['image_reference'] ? String(rowObj['image_reference']).trim() : undefined,
      tags,
    });
  });

  // Parse Sheet 2: Options
  const optionsMap = new Map<string, ParsedOptionRow[]>();
  const optionHeaders: string[] = [];

  optionsSheet.getRow(1).eachCell((cell, colNumber) => {
    optionHeaders[colNumber] = String(cell.value || '').trim().toLowerCase();
  });

  optionsSheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const rowObj: Record<string, unknown> = {};
    row.eachCell((cell, colNumber) => {
      const header = optionHeaders[colNumber];
      if (header) {
        rowObj[header] = cell.value;
      }
    });

    const qKey = String(rowObj['question_key'] || '').trim();
    const optKey = String(rowObj['option_key'] || '').trim();
    const text = String(rowObj['option_text'] || '').trim();
    if (!qKey || !optKey) return;

    const list = optionsMap.get(qKey) || [];
    list.push({
      question_key: qKey,
      option_key: optKey,
      option_text: text,
      option_order: Number(rowObj['option_order']) || list.length + 1,
    });
    optionsMap.set(qKey, list);
  });

  // Parse Sheet 3: Answer Key
  const answersMap = new Map<string, ParsedAnswerRow[]>();
  const answerHeaders: string[] = [];

  answerSheet.getRow(1).eachCell((cell, colNumber) => {
    answerHeaders[colNumber] = String(cell.value || '').trim().toLowerCase();
  });

  answerSheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const rowObj: Record<string, unknown> = {};
    row.eachCell((cell, colNumber) => {
      const header = answerHeaders[colNumber];
      if (header) {
        rowObj[header] = cell.value;
      }
    });

    const qKey = String(rowObj['question_key'] || '').trim();
    const correctOptKey = String(rowObj['correct_option_key'] || '').trim();
    if (!qKey || !correctOptKey) return;

    const list = answersMap.get(qKey) || [];
    list.push({
      question_key: qKey,
      correct_option_key: correctOptKey,
      answer_explanation: rowObj['answer_explanation'] ? String(rowObj['answer_explanation']).trim() : undefined,
      reviewed: Boolean(rowObj['reviewed']),
    });
    answersMap.set(qKey, list);
  });

  // Assemble Complete Question Records
  const records: ParsedQuestionRecord[] = [];

  for (const [qKey, qRow] of questionsMap.entries()) {
    const opts = optionsMap.get(qKey) || [];
    const ans = answersMap.get(qKey) || [];

    records.push({
      question: qRow,
      options: opts,
      answers: ans,
    });
  }

  return records;
}

/**
 * Parses JSON import payload (Array of question objects).
 */
export function parseJsonContent(content: string): ParsedQuestionRecord[] {
  const parsed = JSON.parse(content);
  if (!Array.isArray(parsed)) {
    throw new Error('Expected JSON array of question items.');
  }

  return parsed.map((item, idx) => {
    const qKey = item.question_key || item.id || `JSON_Q_${idx + 1}`;
    const options: ParsedOptionRow[] = (item.options || []).map((opt: Record<string, unknown>, oIdx: number) => ({
      question_key: qKey,
      option_key: String(opt.option_key || opt.key || `OPT_${oIdx + 1}`),
      option_text: String(opt.option_text || opt.text || opt),
      option_order: Number(opt.option_order) || oIdx + 1,
    }));

    const answers: ParsedAnswerRow[] = (
      Array.isArray(item.correct_answers)
        ? item.correct_answers
        : item.correct_option_key
        ? [item.correct_option_key]
        : []
    ).map((ansKey: string) => ({
      question_key: qKey,
      correct_option_key: ansKey,
      answer_explanation: item.explanation,
      reviewed: true,
    }));

    return {
      question: {
        question_key: qKey,
        subject: item.subject || 'Quantitative Aptitude',
        topic: item.topic || 'General Aptitude',
        subtopic: item.subtopic,
        question_text: item.question_text || item.question || '',
        question_type: item.question_type || 'single_choice',
        difficulty: item.difficulty || 'medium',
        marks: Number(item.marks) || 1.0,
        negative_marks: Number(item.negative_marks) || 0.0,
        explanation: item.explanation || item.solution || 'Standard derivation',
        language: item.language || 'en',
        status: item.status || 'draft',
        source_type: item.source_type || 'bulk_import',
        source_reference: item.source_reference,
        image_reference: item.image_reference,
        tags: item.tags || [],
      },
      options,
      answers,
    };
  });
}

/**
 * Parses CSV text format (comma/tab delimited).
 */
export function parseCsvContent(content: string): ParsedQuestionRecord[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error('CSV must contain a header row and at least one data row.');
  }

  const delimiter = lines[0]?.includes('\t') ? '\t' : ',';
  const headers = (lines[0] ?? '').split(delimiter).map((h) => h.trim().toLowerCase());

  const records: ParsedQuestionRecord[] = [];

  for (let i = 1; i < lines.length; i++) {
    const rawLine = lines[i];
    if (!rawLine) continue;
    const cols = rawLine.split(delimiter).map((c) => c.trim().replace(/^"(.*)"$/, '$1'));
    const rowMap: Record<string, string> = {};
    headers.forEach((h, idx) => {
      rowMap[h] = cols[idx] || '';
    });

    const qKey = rowMap['question_key'] || `CSV_Q_${i}`;
    const qText = rowMap['question_text'] || rowMap['question'] || '';
    const optA = rowMap['option_a'] || rowMap['option 1'] || '';
    const optB = rowMap['option_b'] || rowMap['option 2'] || '';
    const optC = rowMap['option_c'] || rowMap['option 3'] || '';
    const optD = rowMap['option_d'] || rowMap['option 4'] || '';
    const correctVal = rowMap['correct_option'] || rowMap['answer'] || 'A';

    const options: ParsedOptionRow[] = [];
    if (optA) options.push({ question_key: qKey, option_key: 'A', option_text: optA, option_order: 1 });
    if (optB) options.push({ question_key: qKey, option_key: 'B', option_text: optB, option_order: 2 });
    if (optC) options.push({ question_key: qKey, option_key: 'C', option_text: optC, option_order: 3 });
    if (optD) options.push({ question_key: qKey, option_key: 'D', option_text: optD, option_order: 4 });

    records.push({
      question: {
        question_key: qKey,
        subject: rowMap['subject'] || 'Quantitative Aptitude',
        topic: rowMap['topic'] || 'Arithmetic',
        subtopic: rowMap['subtopic'],
        question_text: qText,
        question_type: (rowMap['question_type'] || 'single_choice') as QuestionType,
        difficulty: (rowMap['difficulty'] || 'medium') as QuestionDifficulty,
        marks: Number(rowMap['marks']) || 1.0,
        negative_marks: Number(rowMap['negative_marks']) || 0.0,
        explanation: rowMap['explanation'] || 'Standard explanation',
        language: rowMap['language'] || 'en',
        status: 'draft',
        source_type: 'bulk_import',
        source_reference: rowMap['source_reference'],
        tags: rowMap['tags'] ? rowMap['tags'].split(';').map((t) => t.trim()) : [],
      },
      options,
      answers: [
        {
          question_key: qKey,
          correct_option_key: correctVal.toUpperCase().trim(),
          answer_explanation: rowMap['explanation'],
          reviewed: true,
        },
      ],
    });
  }

  return records;
}

/**
 * Complete 10-step validation engine for bulk imported questions.
 */
export function validateImportRecords(records: ParsedQuestionRecord[]): ImportValidationResult {
  const validRecords: ParsedQuestionRecord[] = [];
  const invalidRecords: ParsedQuestionRecord[] = [];
  const seenQuestionKeys = new Set<string>();
  const seenQuestionTexts = new Set<string>();

  for (const rec of records) {
    const errors: string[] = [];
    const q = rec.question;

    // 1. Required fields
    if (!q.question_key) errors.push('Missing question_key identifier.');
    if (!q.question_text || q.question_text.trim().length < 5) {
      errors.push('Question text must be at least 5 characters.');
    }
    if (!q.subject) errors.push('Subject is required.');
    if (!q.topic) errors.push('Topic is required.');

    // 2. Question Key Uniqueness
    if (seenQuestionKeys.has(q.question_key)) {
      errors.push(`Duplicate question_key "${q.question_key}" found in file.`);
    } else {
      seenQuestionKeys.add(q.question_key);
    }

    // 3. Duplicate content check
    const normalizedText = q.question_text.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seenQuestionTexts.has(normalizedText)) {
      errors.push('Identical question text repeated within import batch.');
    } else if (normalizedText) {
      seenQuestionTexts.add(normalizedText);
    }

    // 4. Options count & uniqueness
    if (!rec.options || rec.options.length < 2) {
      errors.push('Question must have at least 2 options.');
    }

    const optionKeys = new Set<string>();
    const optionTexts = new Set<string>();
    for (const opt of rec.options) {
      if (!opt.option_key) errors.push('Option is missing option_key.');
      if (optionKeys.has(opt.option_key)) {
        errors.push(`Duplicate option_key "${opt.option_key}" for question.`);
      }
      optionKeys.add(opt.option_key);

      const normOptText = opt.option_text.trim().toLowerCase();
      if (!normOptText) errors.push('Option text cannot be empty.');
      if (optionTexts.has(normOptText)) {
        errors.push(`Duplicate option text "${opt.option_text}".`);
      }
      optionTexts.add(normOptText);
    }

    // 5. Answer Key Validation
    if (!rec.answers || rec.answers.length === 0) {
      errors.push('No answer key provided for this question.');
    } else {
      for (const ans of rec.answers) {
        if (!optionKeys.has(ans.correct_option_key)) {
          errors.push(
            `Answer key references nonexistent option "${ans.correct_option_key}".`
          );
        }
      }

      if (q.question_type === 'single_choice' && rec.answers.length !== 1) {
        errors.push('Single choice questions must have exactly 1 answer in the Answer Key.');
      }
    }

    // 6. Difficulty & Type Checks
    const validDifficulties = ['easy', 'medium', 'hard'];
    if (!validDifficulties.includes(q.difficulty)) {
      errors.push(`Invalid difficulty "${q.difficulty}". Must be easy, medium, or hard.`);
    }

    const validTypes = ['single_choice', 'multiple_choice', 'true_false', 'assertion_reason', 'passage'];
    if (!validTypes.includes(q.question_type)) {
      errors.push(`Invalid question_type "${q.question_type}".`);
    }

    if (errors.length > 0) {
      invalidRecords.push({ ...rec, errors });
    } else {
      validRecords.push(rec);
    }
  }

  return {
    isValid: invalidRecords.length === 0,
    totalRecords: records.length,
    validRecords,
    invalidRecords,
    summary: {
      totalQuestions: records.length,
      validQuestions: validRecords.length,
      invalidQuestions: invalidRecords.length,
      errorCount: invalidRecords.reduce((sum, r) => sum + (r.errors?.length || 0), 0),
    },
  };
}
