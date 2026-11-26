import React from 'react';
import { getSubjects, getTopics } from '@/lib/question-bank/service';
import { TaxonomyClient } from '@/components/admin/TaxonomyClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Curricular Taxonomy | Aptixa Admin',
  description: 'Manage subjects, topics, and subtopic hierarchies.',
};

export default async function AdminSubjectsPage() {
  const [subjects, topics] = await Promise.all([
    getSubjects(),
    getTopics(),
  ]);

  return <TaxonomyClient subjects={subjects} topics={topics} />;
}
