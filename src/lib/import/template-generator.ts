import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

export async function generateAptixaImportTemplate(): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Aptixa Assessment Management';
  workbook.created = new Date();

  // Header styling tokens
  const headerFill: ExcelJS.Fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF0F172A' }, // Navy #0F172A
  };
  const headerFont: Partial<ExcelJS.Font> = {
    name: 'Plus Jakarta Sans',
    size: 11,
    bold: true,
    color: { argb: 'FFFFFFFF' },
  };

  // -------------------------------------------------------------
  // Sheet 1: Questions
  // -------------------------------------------------------------
  const sheet1 = workbook.addWorksheet('Questions', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });
  sheet1.columns = [
    { header: 'question_key', key: 'question_key', width: 18 },
    { header: 'subject', key: 'subject', width: 22 },
    { header: 'topic', key: 'topic', width: 22 },
    { header: 'subtopic', key: 'subtopic', width: 22 },
    { header: 'question_text', key: 'question_text', width: 45 },
    { header: 'question_type', key: 'question_type', width: 18 },
    { header: 'difficulty', key: 'difficulty', width: 14 },
    { header: 'marks', key: 'marks', width: 10 },
    { header: 'negative_marks', key: 'negative_marks', width: 15 },
    { header: 'explanation', key: 'explanation', width: 35 },
    { header: 'language', key: 'language', width: 12 },
    { header: 'status', key: 'status', width: 14 },
    { header: 'source_type', key: 'source_type', width: 15 },
    { header: 'source_reference', key: 'source_reference', width: 25 },
    { header: 'image_reference', key: 'image_reference', width: 20 },
    { header: 'tags', key: 'tags', width: 25 },
  ];

  // Apply header styling
  const headerRow1 = sheet1.getRow(1);
  headerRow1.height = 28;
  headerRow1.eachCell((cell) => {
    cell.fill = headerFill;
    cell.font = headerFont;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  // Sample Question Rows
  sheet1.addRow({
    question_key: 'Q_101',
    subject: 'Quantitative Aptitude',
    topic: 'Arithmetic',
    subtopic: 'Time and Work',
    question_text: 'A can finish a work in 18 days and B in 15 days. B worked for 10 days and left. In how many days can A alone finish the remaining work?',
    question_type: 'single_choice',
    difficulty: 'medium',
    marks: 1.0,
    negative_marks: 0.25,
    explanation: "B's 10 days work is 2/3. Remaining work is 1/3. A does it in 18 * (1/3) = 6 days.",
    language: 'en',
    status: 'draft',
    source_type: 'curriculum',
    source_reference: 'Aptixa Quantitative Lessons — Module 24',
    image_reference: '',
    tags: 'Core Aptitude, Speed Math',
  });

  sheet1.addRow({
    question_key: 'Q_102',
    subject: 'Quantitative Aptitude',
    topic: 'Arithmetic',
    subtopic: 'Percentages',
    question_text: 'Which of the following statements about successive discounts of 20% and 10% are mathematically TRUE?',
    question_type: 'multiple_choice',
    difficulty: 'hard',
    marks: 2.0,
    negative_marks: 0.5,
    explanation: 'Effective single discount formula: 20 + 10 - (20*10)/100 = 28%. Multiplier is 0.72.',
    language: 'en',
    status: 'draft',
    source_type: 'manual',
    source_reference: 'Placement Assessment 2026',
    image_reference: '',
    tags: 'Core Aptitude',
  });

  // -------------------------------------------------------------
  // Sheet 2: Options
  // -------------------------------------------------------------
  const sheet2 = workbook.addWorksheet('Options', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });
  sheet2.columns = [
    { header: 'question_key', key: 'question_key', width: 18 },
    { header: 'option_key', key: 'option_key', width: 15 },
    { header: 'option_text', key: 'option_text', width: 40 },
    { header: 'option_order', key: 'option_order', width: 14 },
  ];

  const headerRow2 = sheet2.getRow(1);
  headerRow2.height = 28;
  headerRow2.eachCell((cell) => {
    cell.fill = headerFill;
    cell.font = headerFont;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  // Sample Options for Q_101
  sheet2.addRow({ question_key: 'Q_101', option_key: 'OPT_1', option_text: '5 days', option_order: 1 });
  sheet2.addRow({ question_key: 'Q_101', option_key: 'OPT_2', option_text: '5.5 days', option_order: 2 });
  sheet2.addRow({ question_key: 'Q_101', option_key: 'OPT_3', option_text: '6 days', option_order: 3 });
  sheet2.addRow({ question_key: 'Q_101', option_key: 'OPT_4', option_text: '8 days', option_order: 4 });

  // Sample Options for Q_102
  sheet2.addRow({ question_key: 'Q_102', option_key: 'OPT_A', option_text: 'The effective single discount is 28%', option_order: 1 });
  sheet2.addRow({ question_key: 'Q_102', option_key: 'OPT_B', option_text: 'The effective single discount is less than the sum of individual discounts (30%)', option_order: 2 });
  sheet2.addRow({ question_key: 'Q_102', option_key: 'OPT_C', option_text: 'The order of applying discounts changes the final price', option_order: 3 });
  sheet2.addRow({ question_key: 'Q_102', option_key: 'OPT_D', option_text: 'The effective multiplier on the marked price is 0.72', option_order: 4 });

  // -------------------------------------------------------------
  // Sheet 3: Answer Key
  // -------------------------------------------------------------
  const sheet3 = workbook.addWorksheet('Answer Key', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });
  sheet3.columns = [
    { header: 'question_key', key: 'question_key', width: 18 },
    { header: 'correct_option_key', key: 'correct_option_key', width: 20 },
    { header: 'answer_explanation', key: 'answer_explanation', width: 40 },
    { header: 'reviewed', key: 'reviewed', width: 14 },
  ];

  const headerRow3 = sheet3.getRow(1);
  headerRow3.height = 28;
  headerRow3.eachCell((cell) => {
    cell.fill = headerFill;
    cell.font = headerFont;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  // Sample Answers (Q_101 single correct; Q_102 multi-correct)
  sheet3.addRow({
    question_key: 'Q_101',
    correct_option_key: 'OPT_3',
    answer_explanation: 'Option 3 is correct. Remaining work (1/3) * 18 = 6 days.',
    reviewed: true,
  });

  sheet3.addRow({
    question_key: 'Q_102',
    correct_option_key: 'OPT_A',
    answer_explanation: 'Option A is correct: discount is 28%.',
    reviewed: true,
  });
  sheet3.addRow({
    question_key: 'Q_102',
    correct_option_key: 'OPT_B',
    answer_explanation: 'Option B is correct: 28% < 30%.',
    reviewed: true,
  });
  sheet3.addRow({
    question_key: 'Q_102',
    correct_option_key: 'OPT_D',
    answer_explanation: 'Option D is correct: multiplier is 0.72.',
    reviewed: true,
  });

  // -------------------------------------------------------------
  // Sheet 4: Instructions
  // -------------------------------------------------------------
  const sheet4 = workbook.addWorksheet('Instructions');
  sheet4.columns = [
    { header: 'Section', key: 'section', width: 22 },
    { header: 'Guideline & Rule', key: 'rule', width: 75 },
    { header: 'Allowed / Required Values', key: 'values', width: 45 },
  ];

  const headerRow4 = sheet4.getRow(1);
  headerRow4.height = 28;
  headerRow4.eachCell((cell) => {
    cell.fill = headerFill;
    cell.font = headerFont;
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  const instructionsData = [
    ['Sheet 1: Questions', 'question_key must be unique across the entire workbook. Used to link Options and Answer Key.', 'String, e.g. Q_001, Q_002'],
    ['Sheet 1: Questions', 'subject and topic must match valid curricular taxonomy.', 'e.g. Quantitative Aptitude, Logical Reasoning'],
    ['Sheet 1: Questions', 'question_type defines question constraints and answer validation.', 'single_choice, multiple_choice, true_false, assertion_reason, passage'],
    ['Sheet 1: Questions', 'difficulty level for adaptive test delivery.', 'easy, medium, hard'],
    ['Sheet 1: Questions', 'marks and negative_marks must be numerical.', 'marks >= 0.25; negative_marks >= 0.0'],
    ['Sheet 1: Questions', 'status marks initial question state in the question bank lifecycle.', 'draft, pending_review'],
    ['Sheet 1: Questions', 'source_type describes where the question originated.', 'manual, bulk_import, ai_generated, textbook, past_paper'],
    ['Sheet 2: Options', 'Every question must have corresponding rows in Sheet 2 matching its question_key.', 'Minimum 2 options per question'],
    ['Sheet 2: Options', 'option_key must be unique per question.', 'e.g. OPT_1, OPT_A, etc.'],
    ['Sheet 3: Answer Key', 'correct_option_key must reference an existing option_key from Sheet 2.', 'Single choice requires 1 row. Multi-choice requires >= 1 row.'],
    ['Security Policy', 'Sheet 3 is strictly restricted to administrative ingestion and is NEVER exposed to candidate-facing APIs.', 'Admin Confidential'],
  ];

  instructionsData.forEach(([sec, rule, val]) => {
    sheet4.addRow({ section: sec, rule, values: val });
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export async function writeTemplateToDisk(): Promise<string> {
  const buffer = await generateAptixaImportTemplate();
  const dir = path.join(process.cwd(), 'public', 'templates');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const filePath = path.join(dir, 'Aptixa_MCQ_Import_Template.xlsx');
  fs.writeFileSync(filePath, buffer);
  return filePath;
}

export const generateMCQImportWorkbook = generateAptixaImportTemplate;
