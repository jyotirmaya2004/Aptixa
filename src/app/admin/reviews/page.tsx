import React from 'react';
import { getQuestions } from '@/lib/question-bank/service';
import { ReviewQueueClient } from '@/components/admin/ReviewQueueClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Editorial Review Queue | Aptixa Admin',
  description: 'Review and approve pending questions before publication.',
};

export default async function AdminReviewsPage() {
  const { questions } = await getQuestions({ status: 'pending_review' });
  const allDrafts = await getQuestions();

  return (
    <ReviewQueueClient
      pendingQuestions={questions}
      allCount={allDrafts.total}
    />
  );
}
