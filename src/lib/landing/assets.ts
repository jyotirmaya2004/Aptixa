import { WORD_ANALOGY_PRACTICE_QUESTIONS } from '@/lib/lms/word-analogy-data';

const DEFAULT_SUPABASE_URL = 'https://fszgvzgpckiqtzxlpsqa.supabase.co';

function getStorageBase(): string {
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, '');
  if (!base || base.includes('placeholder-project.supabase.co')) {
    return `${DEFAULT_SUPABASE_URL}/storage/v1/object/public/subject-animations`;
  }
  return `${base}/storage/v1/object/public/subject-animations`;
}

export const LANDING_LOTTIE_ASSETS = {
  heroLearning: `${getStorageBase()}/learning-study.lottie`,
  practiceOnlineTest: `${getStorageBase()}/reasoning-analytics.lottie`,
  completedSteps: `${getStorageBase()}/academic-concepts.lottie`,
} as const;

export type LandingVectorKey =
  | 'heroStudy'
  | 'onlineTest'
  | 'completedSteps'
  | 'mathematics'
  | 'puzzleSolved'
  | 'readingBook'
  | 'aroundWorld'
  | 'logicTarget'
  | 'conceptAnswered'
  | 'growthAnalytics'
  | 'bankingFinance';

export interface LandingSubjectSpec {
  slug: string;
  title: string;
  vectorKey: LandingVectorKey;
  href: string;
}

export const ALL_LANDING_VECTOR_KEYS: LandingVectorKey[] = [
  'mathematics',
  'puzzleSolved',
  'readingBook',
  'aroundWorld',
  'logicTarget',
  'conceptAnswered',
  'growthAnalytics',
  'onlineTest',
  'completedSteps',
  'heroStudy',
];

const SLUG_VECTOR_MAP: Record<string, LandingVectorKey> = {
  '01_Reasoning_Ability': 'puzzleSolved',
  '02_Quantitative_Aptitude': 'mathematics',
  '03_Mathematics': 'growthAnalytics',
  '04_General_Studies': 'logicTarget',
  '05_General_Knowledge': 'aroundWorld',
  '06_English_Language': 'readingBook',
  '07_Computer_Awareness': 'onlineTest',
  '08_Current_Affairs': 'conceptAnswered',
  '09_Banking_and_Financial_Awareness': 'bankingFinance',
  '10_Exam_Specific_Preparation': 'completedSteps',
};

export function resolveSubjectVectorKey(slug: string, index = 0): LandingVectorKey {
  if (SLUG_VECTOR_MAP[slug]) {
    return SLUG_VECTOR_MAP[slug];
  }
  return ALL_LANDING_VECTOR_KEYS[index % ALL_LANDING_VECTOR_KEYS.length] ?? 'mathematics';
}

export const CURATED_LANDING_SUBJECTS: LandingSubjectSpec[] = [
  {
    slug: '02_Quantitative_Aptitude',
    title: 'Quantitative Aptitude',
    vectorKey: 'mathematics',
    href: '/learn/02_Quantitative_Aptitude',
  },
  {
    slug: '01_Reasoning_Ability',
    title: 'Reasoning Ability',
    vectorKey: 'puzzleSolved',
    href: '/learn/01_Reasoning_Ability',
  },
  {
    slug: '06_English_Language',
    title: 'English Language',
    vectorKey: 'readingBook',
    href: '/learn/06_English_Language',
  },
  {
    slug: '05_General_Knowledge',
    title: 'General Awareness',
    vectorKey: 'aroundWorld',
    href: '/learn/05_General_Knowledge',
  },
  {
    slug: '04_General_Studies',
    title: 'General Studies',
    vectorKey: 'logicTarget',
    href: '/learn/04_General_Studies',
  },
];

const sampleSource = WORD_ANALOGY_PRACTICE_QUESTIONS[0]!;

export const LANDING_SAMPLE_QUESTION = {
  topicLabel: 'Reasoning · Word Analogy',
  stem: sampleSource.question_text,
  options: sampleSource.options.map((opt) => ({
    id: opt.id,
    text: opt.option_text,
  })),
  correctOptionId: sampleSource.correct_option_id ?? sampleSource.options[0]?.id ?? '',
  explanation: sampleSource.explanation ?? '',
};
