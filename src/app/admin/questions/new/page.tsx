import React from 'react';
import { getSubjects, getTopics, getAllTags } from '@/lib/question-bank/service';
import { QuestionCreatorClient } from '@/components/admin/QuestionCreatorClient';

export const dynamic = 'force-dynamic';

export default async function NewQuestionPage() {
  const [subjects, topics, tags] = await Promise.all([
    getSubjects(),
    getTopics(),
    getAllTags(),
  ]);

  return <QuestionCreatorClient subjects={subjects} topics={topics} availableTags={tags} />;
}
