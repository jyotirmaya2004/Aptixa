import React from 'react';
import { getQuestions, getSubjects, getTopics, getAllTags } from '@/lib/question-bank/service';
import { QuestionsManagerClient } from '@/components/admin/QuestionsManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminQuestionsPage() {
  const [{ questions, total }, subjects, topics, tags] = await Promise.all([
    getQuestions({ limit: 100 }),
    getSubjects(),
    getTopics(),
    getAllTags(),
  ]);

  return (
    <QuestionsManagerClient
      initialQuestions={questions}
      totalCount={total}
      subjects={subjects}
      topics={topics}
      availableTags={tags}
    />
  );
}
