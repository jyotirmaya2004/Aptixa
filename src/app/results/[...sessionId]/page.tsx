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
    description: 'Detailed diagnostic score breakdown and step-by-step examination analysis.',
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
  const questions = await getExamSessionQuestions(cleanSlug, 30);

  return <ResultsClient sessionId={cleanSlug} questions={questions} />;
}
