import { redirect } from 'next/navigation';
import { getExamSessionQuestions, normalizeDataPath, resolveCleanSlug } from '@/lib/data';
import { QuizWorkspaceClient } from './QuizWorkspaceClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface QuizPageProps {
  params: Promise<{ sessionId: string[] }>;
  searchParams: Promise<{
    mode?: string | string[];
    count?: string | string[];
    difficulty?: string | string[];
    time?: string | string[];
    tags?: string | string[];
    pyq?: string | string[];
  }>;
}

export async function generateMetadata({ params }: QuizPageProps): Promise<Metadata> {
  const { sessionId } = await params;
  const rawId = Array.isArray(sessionId) ? sessionId.join('/') : (sessionId || '');
  const cleanSlug = resolveCleanSlug(rawId);
  const displayTitle = cleanSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${displayTitle} Quiz — Aptixa`,
    description: `Timed practice quiz for ${displayTitle}.`,
  };
}

export default async function QuizPage({ params, searchParams }: QuizPageProps) {
  const { sessionId } = await params;
  const sp = await searchParams;
  const firstStr = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);
  const queryCount = firstStr(sp.count);
  const queryDifficulty = firstStr(sp.difficulty);
  const queryTime = firstStr(sp.time);
  const queryTags = Array.isArray(sp.tags) ? sp.tags.join(',') : sp.tags;
  const queryPyq = firstStr(sp.pyq);

  const rawId = Array.isArray(sessionId) ? sessionId.join('/') : (sessionId || '');
  const cleanSessionId = normalizeDataPath(rawId);

  // Redirect any legacy URL containing rs_agrawal or .json to clean slug
  if (
    cleanSessionId.includes('rs_agrawal') ||
    cleanSessionId.includes('arun_sharma') ||
    cleanSessionId.endsWith('.json')
  ) {
    const cleanSlug = resolveCleanSlug(cleanSessionId);
    const sp = new URLSearchParams();
    if (queryCount) sp.set('count', queryCount);
    if (queryDifficulty) sp.set('difficulty', queryDifficulty);
    if (queryTime) sp.set('time', queryTime);
    if (queryTags) sp.set('tags', queryTags);
    if (queryPyq) sp.set('pyq', queryPyq);
    const qs = sp.toString() ? `?${sp.toString()}` : '';
    redirect(`/quiz/${cleanSlug}${qs}`);
  }

  const limit =
    queryCount?.toLowerCase() === 'all'
      ? 1000
      : queryCount
        ? Math.min(Math.max(parseInt(queryCount, 10) || 30, 5), 1000)
        : 30;

  const customTimeMinutes = queryTime ? parseInt(queryTime, 10) : undefined;
  const customInitialTimeSeconds =
    customTimeMinutes && !isNaN(customTimeMinutes) ? customTimeMinutes * 60 : undefined;

  const parsedTags = queryTags
    ? queryTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : undefined;
  const pyqOnly = queryPyq === 'true' || cleanSessionId === 'pyq';

  let questions: Awaited<ReturnType<typeof getExamSessionQuestions>> = [];
  try {
    questions = await getExamSessionQuestions(cleanSessionId, limit, queryDifficulty, {
      tags: parsedTags,
      pyqOnly,
    });
  } catch (err) {
    console.error('Failed to load quiz session questions:', err);
  }

  // Clean, professional title
  const cleanSlug = resolveCleanSlug(cleanSessionId);
  const displayTitle =
    parsedTags && parsedTags.length > 0
      ? `${parsedTags.join(' · ').replace(/-/g, ' ').toUpperCase()}${pyqOnly ? ' PYQ' : ''} EVALUATION`
      : `${cleanSlug.replace(/-/g, ' ').toUpperCase()} EVALUATION`;

  return (
    <QuizWorkspaceClient
      sessionId={cleanSlug}
      initialQuestions={questions}
      title={displayTitle}
      customInitialTimeSeconds={customInitialTimeSeconds}
    />
  );
}
