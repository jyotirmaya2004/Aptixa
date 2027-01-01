#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return null;
  return JSON.parse(fs.readFileSync(full, 'utf-8'));
}

function normalizeStem(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function collectQuestionsFromDir(relDir) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  const results = [];

  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8'));
    let qs = [];
    if (Array.isArray(data.questions)) qs = data.questions;
    else if (data.exercise && Array.isArray(data.exercise.questions)) qs = data.exercise.questions;
    else if (Array.isArray(data.practice_questions)) qs = data.practice_questions;
    else if (Array.isArray(data)) qs = data;

    results.push({
      file: `${relDir}/${file}`,
      chapter: data.chapter || data.title || file.replace('.json', ''),
      count: qs.length,
      stems: qs.map((q) => normalizeStem(q.question || q.question_text)),
    });
  }
  return results;
}

function analyzeTaxonomy(taxonomy) {
  const summary = [];
  for (const branch of taxonomy.branches || []) {
    const subjects = [];
    for (const sub of branch.children || []) {
      const chapters = sub.children || [];
      subjects.push({
        serial: sub.serial_number,
        slug: sub.slug,
        title: sub.title,
        chapterCount: chapters.length,
        isEmpty: chapters.length === 0,
        chapters: chapters.map((c) => ({
          id: c.id,
          slug: c.slug,
          title: c.title,
          path: c.path,
          topicCount: (c.children || []).length,
        })),
      });
    }
    summary.push({
      serial: branch.serial_number,
      slug: branch.slug,
      title: branch.title,
      subjectCount: subjects.length,
      emptySubjectCount: subjects.filter((s) => s.isEmpty).length,
      totalChapters: subjects.reduce((acc, s) => acc + s.chapterCount, 0),
      subjects,
    });
  }
  return summary;
}

function main() {
  const taxonomy = readJson('public/data/course_taxonomy.json') || { branches: [] };
  const qb = readJson('data/question_bank.json') || { subjects: [], topics: [], questions: [] };
  const lms = readJson('data/lms_content.json') || {
    courses: [],
    lessons: [],
    memoryMaps: [],
    scenarioExamples: [],
    flashcardDecks: [],
  };
  const slides = readJson('data/concept_slides.json') || { topics: [], slides: [] };
  const placement = readJson('data/placement_questions.json') || { questions: [] };
  const external = readJson('public/data/externalAptitudeQuestions.json') || { topics: {} };

  const rsAgrawal = collectQuestionsFromDir('public/data/rs_agrawal');
  const arunSharma = collectQuestionsFromDir('public/data/arun_sharma');
  const lmsDataFiles = fs
    .readdirSync(path.join(ROOT, 'src/lib/lms'))
    .filter((f) => f.endsWith('-data.ts'));

  const externalCount = Object.values(external.topics || {}).reduce(
    (sum, t) => sum + (t.questions?.length || 0),
    0
  );

  const uniqueStems = new Set();
  for (const q of qb.questions || []) uniqueStems.add(normalizeStem(q.question_text));
  for (const q of placement.questions || []) uniqueStems.add(normalizeStem(q.question));
  for (const t of Object.values(external.topics || {})) {
    for (const q of t.questions || []) uniqueStems.add(normalizeStem(q.question));
  }
  for (const f of [...rsAgrawal, ...arunSharma]) {
    for (const s of f.stems) uniqueStems.add(s);
  }
  uniqueStems.delete('');

  const taxonomySummary = analyzeTaxonomy(taxonomy);

  const report = {
    generatedAt: new Date().toISOString(),
    resources: {
      questionBank: {
        subjects: qb.subjects?.length || 0,
        topics: qb.topics?.length || 0,
        questions: qb.questions?.length || 0,
      },
      lmsContent: {
        courses: lms.courses?.length || 0,
        lessons: lms.lessons?.length || 0,
        memoryMaps: lms.memoryMaps?.length || 0,
        scenarioExamples: lms.scenarioExamples?.length || 0,
        flashcardDecks: lms.flashcardDecks?.length || 0,
      },
      conceptSlides: {
        topics: slides.topics?.length || 0,
        slides: slides.slides?.length || 0,
      },
      placementQuestions: placement.questions?.length || 0,
      externalAptitudeQuestions: externalCount,
      rsAgrawalFiles: rsAgrawal.length,
      rsAgrawalQuestions: rsAgrawal.reduce((sum, f) => sum + f.count, 0),
      arunSharmaFiles: arunSharma.length,
      arunSharmaQuestions: arunSharma.reduce((sum, f) => sum + f.count, 0),
      lmsHardcodedTsModules: lmsDataFiles.length,
      totalUniqueKnownStems: uniqueStems.size,
    },
    taxonomy: taxonomySummary,
    emptySubjects: taxonomySummary.flatMap((b) =>
      b.subjects
        .filter((s) => s.isEmpty)
        .map((s) => ({ branch: b.slug, serial: s.serial, slug: s.slug, title: s.title }))
    ),
  };

  fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT, 'data/content_coverage_report.json'),
    JSON.stringify(report, null, 2) + '\n',
    'utf-8'
  );

  console.log('=== Aptixa Multi-Resource Content Analysis ===');
  console.log('Taxonomy Branches:', taxonomySummary.length);
  for (const b of taxonomySummary) {
    console.log(
      `  ${b.serial} ${b.title}: ${b.subjectCount} subjects (${b.emptySubjectCount} empty), ${b.totalChapters} chapters`
    );
  }
  console.log('Empty Subjects:', report.emptySubjects.map((s) => `${s.serial} ${s.title}`).join(', '));
  console.log('Live JSON Stores:', JSON.stringify(report.resources));
  console.log('Report written to data/content_coverage_report.json');
}

main();
