import { redirect } from 'next/navigation';
import { getExamSessionQuestions, normalizeDataPath, resolveCleanSlug } from '@/lib/data';
import { ResultsClient } from './ResultsClient';
import type { Metadata } from 'next';

interface ResultsPageProps {
  params: Promise<{ sessionId: string[] }>;
}

export async function generateMetadata({ params }: ResultsPageProps): Promise<Metadata> {
  const { sessionId } = await params;
  const rawId = Array.isArray(sessionId) ? sessionId.join('/') : (sessionId || '');
  const cleanSlug = resolveCleanSlug(rawId);
  const displayTitle = cleanSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${displayTitle} Performance Report — Aptixa`,
    description: 'Detailed score breakdown and step-by-step solutions for your quiz.',
  };
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { sessionId } = await params;
  const rawId = Array.isArray(sessionId) ? sessionId.join('/') : (sessionId || '');
  const cleanSessionId = normalizeDataPath(rawId);

  // Redirect any legacy URL containing rs_agrawal or .json to clean slug
  if (
    cleanSessionId.includes('rs_agrawal') ||
    cleanSessionId.includes('arun_sharma') ||
    cleanSessionId.endsWith('.json')
  ) {
    const cleanSlug = resolveCleanSlug(cleanSessionId);
    redirect(`/results/${cleanSlug}`);
  }

  const cleanSlug = resolveCleanSlug(cleanSessionId);
  let questions: Awaited<ReturnType<typeof getExamSessionQuestions>> = [];
  try {
    questions = await getExamSessionQuestions(cleanSlug, 1000);
  } catch (err) {
    console.error('Failed to load results session questions:', err);
  }

  return <ResultsClient sessionId={cleanSlug} questions={questions} />;
}
