#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();

const PROMO_RE =
  /(t\.me\/|join\s+telegram|freshersnow|myplacementprep|allindiajobs|matterhere|prepinsta|mygeekmonkey|placementpapers\.net|downloadmela|entrance-exam\.net|123eng|geekplacement|prodevelopertutorial|500\+\s*free\s+mock|pro\s+material\s+series|https?:\/\/|www\.)/i;

function normalizeStem(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function readJson(relPath, fallback) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return fallback;
  return JSON.parse(fs.readFileSync(full, 'utf-8'));
}

function writeJsonAtomic(relPath, data) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const tmp = `${full}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  fs.renameSync(tmp, full);
}

function loadExistingStemSet() {
  const stems = new Set();
  const add = (t) => {
    const n = normalizeStem(t);
    if (n) stems.add(n);
  };

  const qb = readJson('data/question_bank.json', { questions: [] });
  for (const q of qb.questions || []) add(q.question_text);

  const pq = readJson('data/placement_questions.json', { questions: [] });
  for (const q of pq.questions || []) add(q.question);

  const ext = readJson('public/data/externalAptitudeQuestions.json', { topics: {} });
  for (const t of Object.values(ext.topics || {})) {
    for (const q of t.questions || []) add(q.question);
  }

  for (const dirRel of ['public/data/rs_agrawal', 'public/data/arun_sharma']) {
    const dir = path.join(ROOT, dirRel);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const d = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8'));
      const qs = d.questions || d.exercise?.questions || d.practice_questions || [];
      for (const q of qs) add(q.question || q.question_text);
    }
  }
  return stems;
}

function validateSpec(spec, existingStems) {
  const errors = [];
  if (!spec.phase || !spec.subject?.name || !spec.topic?.name) {
    errors.push('Spec must include phase, subject.name, and topic.name.');
  }
  if (!Array.isArray(spec.questions) || spec.questions.length === 0) {
    errors.push('Spec must include a non-empty questions array.');
  }

  const seenSpecStems = new Set();
  (spec.questions || []).forEach((q, idx) => {
    const prefix = `Question[${idx}]`;
    const stem = String(q.question_text || '').trim();
    if (stem.length < 12) errors.push(`${prefix}: question_text too short.`);
    if (PROMO_RE.test(stem)) errors.push(`${prefix}: promotional/URL text detected in question_text.`);

    const norm = normalizeStem(stem);
    if (seenSpecStems.has(norm)) errors.push(`${prefix}: duplicate question_text inside phase spec.`);
    if (existingStems.has(norm)) errors.push(`${prefix}: duplicate of an existing question in repo.`);
    seenSpecStems.add(norm);

    if (!Array.isArray(q.options) || q.options.length < 4) {
      errors.push(`${prefix}: must have at least 4 options.`);
    } else {
      const optSet = new Set();
      q.options.forEach((opt, oi) => {
        const txt = String(opt || '').trim();
        if (!txt) errors.push(`${prefix}.options[${oi}]: empty option.`);
        if (PROMO_RE.test(txt)) errors.push(`${prefix}.options[${oi}]: promotional/URL text detected.`);
        if (optSet.has(txt.toLowerCase())) errors.push(`${prefix}.options[${oi}]: duplicate option.`);
        optSet.add(txt.toLowerCase());
      });
    }

    if (
      typeof q.correct_option_index !== 'number' ||
      q.correct_option_index < 0 ||
      q.correct_option_index >= (q.options?.length || 0)
    ) {
      errors.push(`${prefix}: invalid correct_option_index.`);
    }

    if (!['easy', 'medium', 'hard'].includes(q.difficulty)) {
      errors.push(`${prefix}: difficulty must be easy, medium, or hard.`);
    }
    if (!q.explanation || String(q.explanation).trim().length < 10) {
      errors.push(`${prefix}: enriched explanation is required.`);
    }
    if (!q.solution || String(q.solution).trim().length < 10) {
      errors.push(`${prefix}: step-by-step solution is required.`);
    }
    if (!Array.isArray(q.tags) || q.tags.length === 0) {
      errors.push(`${prefix}: at least one tag is required.`);
    }
  });

  return errors;
}

function mergeIntoStores(spec) {
  const now = new Date().toISOString();
  const qb = readJson('data/question_bank.json', {
    subjects: [],
    topics: [],
    tags: [],
    questions: [],
    auditLogs: [],
  });

  // 1. Ensure Subject
  const subjectSlug = spec.subject.slug || slugify(spec.subject.name);
  let subject = qb.subjects.find(
    (s) => s.slug === subjectSlug || s.name.toLowerCase() === spec.subject.name.toLowerCase()
  );
  if (!subject) {
    subject = {
      id: spec.subject.id || crypto.randomUUID(),
      name: spec.subject.name,
      slug: subjectSlug,
      description: spec.subject.description || `${spec.subject.name} curriculum bank`,
      created_at: now,
    };
    qb.subjects.push(subject);
  }

  // 2. Ensure Topic
  let topic = qb.topics.find(
    (t) => t.subject_id === subject.id && t.name.toLowerCase() === spec.topic.name.toLowerCase()
  );
  if (!topic) {
    topic = {
      id: spec.topic.id || crypto.randomUUID(),
      subject_id: subject.id,
      parent_topic_id: null,
      name: spec.topic.name,
      description: spec.topic.description || `${spec.topic.name} practice module`,
      created_at: now,
    };
    qb.topics.push(topic);
  }

  // 3. Upsert Tags & Questions
  const tagMap = new Map((qb.tags || []).map((t) => [t.slug, t]));
  let addedQuestions = 0;

  for (const q of spec.questions) {
    const qId = q.id || crypto.randomUUID();
    const options = q.options.map((optText, idx) => ({
      id: `${qId}-opt-${idx + 1}`,
      question_id: qId,
      option_text: String(optText).trim(),
      option_order: idx + 1,
    }));
    const correctId = options[q.correct_option_index].id;

    const qTags = q.tags.map((rawTag) => {
      const tSlug = slugify(rawTag);
      let tagObj = tagMap.get(tSlug);
      if (!tagObj) {
        tagObj = {
          id: `tag-${tSlug}`,
          name: rawTag,
          slug: tSlug,
          tag_type: tSlug === 'pyq' ? 'exam' : 'concept',
          question_count: 0,
        };
        tagMap.set(tSlug, tagObj);
        qb.tags.push(tagObj);
      }
      tagObj.question_count = (tagObj.question_count || 0) + 1;
      return { id: tagObj.id, name: tagObj.name, slug: tagObj.slug };
    });

    qb.questions.push({
      id: qId,
      topic_id: topic.id,
      question_text: q.question_text.trim(),
      question_type: 'single_choice',
      difficulty: q.difficulty,
      marks: q.marks ?? 1,
      negative_marks: q.negative_marks ?? 0.25,
      language: 'en',
      status: 'published',
      image_url: null,
      passage_context: q.passage_context || null,
      created_at: now,
      updated_at: now,
      options,
      correct_answers: [correctId],
      explanation: {
        id: `exp-${qId}`,
        question_id: qId,
        explanation: q.explanation.trim(),
        solution: q.solution.trim(),
      },
      tags: qTags,
      source: {
        id: `src-${qId}`,
        question_id: qId,
        source_type: q.is_pyq ? 'pyq' : 'curated',
        source_reference: `Aptixa ${spec.phase} — ${spec.topic.name}`,
        created_at: now,
      },
      reviews: [],
    });
    addedQuestions++;
  }

  writeJsonAtomic('data/question_bank.json', qb);

  // 4. Optional LMS enrichment (lesson, flashcardDeck, scenario, memoryMap)
  if (spec.lms) {
    const lms = readJson('data/lms_content.json', {
      courses: [],
      lessons: [],
      examSyllabusMappings: [],
      memoryMaps: [],
      scenarioExamples: [],
      flashcardDecks: [],
      examTopicWeightages: [],
    });

    if (spec.lms.lesson && !lms.lessons.some((l) => l.slug === spec.lms.lesson.slug)) {
      lms.lessons.push(spec.lms.lesson);
    }
    if (spec.lms.flashcardDeck) {
      const deck = spec.lms.flashcardDeck;
      deck.card_count = (deck.cards || []).length;
      if (!lms.flashcardDecks.some((d) => d.id === deck.id)) {
        lms.flashcardDecks.push(deck);
      }
    }
    if (spec.lms.memoryMap && !lms.memoryMaps.some((m) => m.id === spec.lms.memoryMap.id)) {
      lms.memoryMaps.push(spec.lms.memoryMap);
    }
    if (spec.lms.scenario && !lms.scenarioExamples.some((s) => s.id === spec.lms.scenario.id)) {
      lms.scenarioExamples.push(spec.lms.scenario);
    }

    writeJsonAtomic('data/lms_content.json', lms);
  }

  // 5. Optional Concept Slides enrichment
  if (spec.conceptSlides?.topic && Array.isArray(spec.conceptSlides.slides)) {
    const cs = readJson('data/concept_slides.json', { topics: [], slides: [] });
    if (!cs.topics.some((t) => t.slug === spec.conceptSlides.topic.slug)) {
      cs.topics.push(spec.conceptSlides.topic);
      cs.slides.push(...spec.conceptSlides.slides);
      writeJsonAtomic('data/concept_slides.json', cs);
    }
  }

  return { addedQuestions, totalQuestions: qb.questions.length };
}

function main() {
  const args = process.argv.slice(2);
  const specIdx = args.indexOf('--spec');
  if (specIdx === -1 || !args[specIdx + 1]) {
    console.error('Usage: node scripts/generate-phase-content.mjs --spec <path-to-spec.json> [--validate-only]');
    process.exit(1);
  }
  const validateOnly = args.includes('--validate-only');
  const specPath = args[specIdx + 1];
  const spec = readJson(specPath, null);
  if (!spec) {
    console.error(`Spec file not found: ${specPath}`);
    process.exit(1);
  }

  const existingStems = loadExistingStemSet();
  const errors = validateSpec(spec, existingStems);
  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    for (const err of errors.slice(0, 20)) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(`Validated ${spec.questions.length} enriched questions for ${spec.phase} (${spec.topic.name}).`);
  if (validateOnly) return;

  const result = mergeIntoStores(spec);
  console.log(`Merged ${result.addedQuestions} questions. Total in data/question_bank.json: ${result.totalQuestions}.`);
}

main();
