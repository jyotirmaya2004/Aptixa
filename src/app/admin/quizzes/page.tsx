import React from 'react';
import { getPublishedQuizzes } from '@/lib/quiz/service';
import { getTopics } from '@/lib/question-bank/service';
import { QuizManagerClient } from '@/components/admin/QuizManagerClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Quiz & Assessment Management | Aptixa Admin',
  description: 'Design subject-wise, topic-wise, and adaptive quizzes with random question selection.',
};

export default async function AdminQuizzesPage() {
  const [quizzes, topics] = await Promise.all([
    getPublishedQuizzes(),
    getTopics(),
  ]);

  return <QuizManagerClient initialQuizzes={quizzes} topics={topics} />;
}
