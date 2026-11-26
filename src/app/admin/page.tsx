import React from 'react';
import { getQuestions, getSubjects, getTopics } from '@/lib/question-bank/service';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const [{ questions, total }, subjects, topics] = await Promise.all([
    getQuestions({ limit: 50 }),
    getSubjects(),
    getTopics(),
  ]);

  const aiModelName = process.env.NVIDIA_MODEL || 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning';

  return (
    <AdminDashboardClient
      initialQuestions={questions}
      totalCount={total}
      subjects={subjects}
      topics={topics}
      aiModelName={aiModelName}
    />
  );
}
