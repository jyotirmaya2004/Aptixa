import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getPlacementIndex,
  getPlacementQuestionsByCompany,
} from '@/lib/placement/service';
import { QuizWorkspaceClient } from '@/app/quiz/[...sessionId]/QuizWorkspaceClient';
import type { Question } from '@/types';

interface CompanyPageProps {
  params: Promise<{ company: string }>;
}

export async function generateMetadata({ params }: CompanyPageProps): Promise<Metadata> {
  const { company } = await params;
  const slug = company.toLowerCase();
  if (slug === 'all') {
    return {
      title: 'All Placement Practice Questions | Aptixa',
      description: 'Practice verified placement MCQs across all companies.',
    };
  }
  const index = await getPlacementIndex();
  const found = index.companies.find((c) => c.slug === slug);
  if (!found) {
    return { title: 'Placement Practice | Aptixa' };
  }
  return {
    title: `${found.name} Practice & Quiz | Aptixa`,
    description: `Practice ${found.questionCount} placement MCQs and take timed quizzes for ${found.name}.`,
  };
}

export default async function PlacementCompanyPage({ params }: CompanyPageProps) {
  const { company } = await params;
  const slug = company.toLowerCase();
  const index = await getPlacementIndex();

  const companyName =
    slug === 'all'
      ? 'All Companies'
      : index.companies.find((c) => c.slug === slug)?.name;

  if (!companyName) {
    notFound();
  }

  const rawQuestions = await getPlacementQuestionsByCompany(slug);
  const questions: Question[] = rawQuestions.map((q) => ({
    id: q.id,
    category: q.category || 'Placement',
    topic: q.company || companyName,
    difficulty: 'Medium',
    question: q.question,
    options: q.options,
    correctOption: q.correctOption,
    explanation: q.explanation ?? undefined,
    source: q.source,
  }));

  return (
    <QuizWorkspaceClient
      sessionId={`practice-${slug}`}
      initialQuestions={questions}
      title={`${companyName} · Practice`}
      mode="practice"
      backHref="/placement"
    />
  );
}
