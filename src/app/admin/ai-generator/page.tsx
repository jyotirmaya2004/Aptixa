import React from 'react';
import { getSubjects, getTopics } from '@/lib/question-bank/service';
import { AIGeneratorClient } from '@/components/admin/AIGeneratorClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'AI Question Generator | Aptixa Admin',
  description: 'Generate high-quality multiple choice questions using AI and study material.',
};

export default async function AdminAIGeneratorPage() {
  const [subjects, topics] = await Promise.all([
    getSubjects(),
    getTopics(),
  ]);

  return <AIGeneratorClient subjects={subjects} topics={topics} />;
}
