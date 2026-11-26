import { executeSql } from './execute-remote-sql.js';

console.log('--- EXHAUSTIVE QUESTION AUDIT ---');

const sql = `
  SELECT 
    (SELECT COUNT(*) FROM public.questions) as total_questions,
    (SELECT COUNT(*) FROM public.question_options) as total_options,
    (SELECT COUNT(*) FROM public.question_answers) as total_answers,
    (SELECT COUNT(*) FROM public.question_explanations) as total_explanations,
    (SELECT COUNT(*) FROM public.question_sources) as total_sources,
    (SELECT COUNT(*) FROM public.questions q WHERE NOT EXISTS (SELECT 1 FROM public.question_options o WHERE o.question_id = q.id)) as questions_without_options,
    (SELECT COUNT(*) FROM public.questions q WHERE (SELECT COUNT(*) FROM public.question_options o WHERE o.question_id = q.id) < 2) as questions_with_under_2_options,
    (SELECT COUNT(*) FROM public.questions q WHERE NOT EXISTS (SELECT 1 FROM public.question_answers a WHERE a.question_id = q.id)) as questions_without_answers,
    (SELECT COUNT(*) FROM public.questions q WHERE NOT EXISTS (SELECT 1 FROM public.question_explanations e WHERE e.question_id = q.id)) as questions_without_explanations,
    (SELECT COUNT(*) FROM public.question_sources WHERE source_reference ILIKE '%aggarwal%' OR source_reference ILIKE '%agrawal%') as aggarwal_in_sources,
    (SELECT COUNT(*) FROM public.question_explanations WHERE explanation ILIKE '%aggarwal%' OR explanation ILIKE '%agrawal%') as aggarwal_in_explanations,
    (SELECT COUNT(*) FROM public.questions WHERE question_text ILIKE '%aggarwal%' OR question_text ILIKE '%agrawal%') as aggarwal_in_questions;

  SELECT difficulty, COUNT(*) as count FROM public.questions GROUP BY difficulty ORDER BY difficulty;

  SELECT s.name as subject, COUNT(q.id) as question_count
  FROM public.subjects s
  LEFT JOIN public.topics t ON t.subject_id = s.id
  LEFT JOIN public.questions q ON q.topic_id = t.id
  GROUP BY s.name
  ORDER BY question_count DESC;
`;

const res = executeSql(sql);
console.log('Audit Results:');
console.log(res);
