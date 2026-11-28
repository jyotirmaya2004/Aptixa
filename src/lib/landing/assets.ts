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

  const s = slug.toLowerCase();
  if (/bank|financ|econom|rbi|budget|monet|fiscal|tax|commerce/.test(s)) return 'bankingFinance';
  if (/current|affair|news|event|award|sport/.test(s)) return 'conceptAnswered';
  if (/computer|software|hardware|network|cyber|internet|database|os|ms_office/.test(s)) return 'onlineTest';
  if (/english|verbal|grammar|vocab|comprehension|reading|idiom|synonym|antonym/.test(s)) return 'readingBook';
  if (/data|graph|chart|stat|probab|percent|ratio|profit|interest|average|growth/.test(s)) return 'growthAnalytics';
  if (/quant|math|number|arith|algebr|geometr|mensur|trigon|time|speed|work|pipe|boat/.test(s)) return 'mathematics';
  if (/reason|logic|puzzle|analogy|syllog|coding|series|blood|direction|seating|non_verbal|analytical/.test(s)) return 'puzzleSolved';
  if (/geograph|world|global|gk|knowledge|country|capital|environment|ecology/.test(s)) return 'aroundWorld';
  if (/history|polity|constit|science|physics|chem|bio|stud|culture|heritage/.test(s)) return 'logicTarget';
  if (/exam|prep|mock|pyq|test|revision|strategy|practice/.test(s)) return 'completedSteps';

  return ALL_LANDING_VECTOR_KEYS[index % ALL_LANDING_VECTOR_KEYS.length] ?? 'mathematics';
}

const SLUG_LOTTIE_MAP: Record<string, string> = {
  '01_Reasoning_Ability': '/animations/subjects/reasoning-ability.json',
  '02_Quantitative_Aptitude': '/animations/subjects/quantitative-aptitude.json',
  '03_Mathematics': '/animations/subjects/mathematics.json',
  '04_General_Studies': '/animations/subjects/general-studies.json',
  '05_General_Knowledge': '/animations/subjects/general-knowledge.json',
  '06_English_Language': '/animations/subjects/english-language.json',
  '07_Computer_Awareness': '/animations/subjects/computer-awareness.json',
  '08_Current_Affairs': '/animations/subjects/current-affairs.json',
  '09_Banking_and_Financial_Awareness': '/animations/subjects/banking-finance.json',
  '10_Exam_Specific_Preparation': '/animations/subjects/exam-preparation.json',
};

export function resolveSubjectLottieSrc(slug: string): string {
  return SLUG_LOTTIE_MAP[slug] ?? '/animations/subjects/reasoning-ability.json';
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
