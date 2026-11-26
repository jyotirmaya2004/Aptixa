import type { Metadata } from 'next';
import { getCategories } from '@/lib/data';
import { LandingPageClient } from '@/components/sections/LandingPageClient';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Aptixa — AI-Powered Placement & Exam Preparation',
  description:
    'Adaptive aptitude practice with real-time AI proctoring, cognitive diagnostics, and 50,000+ verified questions. Built for SSC CGL, UPSC CSAT, IBPS PO, TCS NQT and campus placement drives.',
  alternates: { canonical: 'https://aptixa.jyotirmayabehera.com' },
  openGraph: {
    title: 'Aptixa — AI-Powered Exam Preparation',
    description:
      'Practice smarter with adaptive question selection, live camera proctoring and cognitive diagnostics.',
    url: 'https://aptixa.jyotirmayabehera.com',
    siteName: 'Aptixa',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aptixa — AI-Powered Exam Preparation',
    description: 'Adaptive aptitude practice for SSC, UPSC, IBPS, TCS NQT and placements.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://aptixa.jyotirmayabehera.com/#website',
      url: 'https://aptixa.jyotirmayabehera.com',
      name: 'Aptixa',
      description:
        'AI-powered placement assessment and competitive examination platform with adaptive question selection, real-time proctoring, and cognitive diagnostics.',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://aptixa.jyotirmayabehera.com/#organization',
      name: 'Aptixa Assessment Council',
      url: 'https://aptixa.jyotirmayabehera.com',
      description:
        'Placement assessment authority and competitive testing standards framework with AI-powered adaptive examination engine.',
    },
  ],
};

export default async function HomePage() {
  const categories = await getCategories();

  return (
    <div className="flex-1 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1">
        <LandingPageClient categories={categories} />
      </main>
      <Footer />
    </div>
  );
}
