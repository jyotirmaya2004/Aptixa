import type { Metadata } from 'next';
import { LandingPageClient } from '@/components/sections/LandingPageClient';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Aptixa — Interactive Concept Learning & Exam Preparation',
  description:
    'Learn concepts visually through structured lessons, interactive mind maps, customized practice tests, previous year questions, and topic progress tracking.',
  alternates: { canonical: 'https://aptixa.jyotirmayabehera.com' },
  openGraph: {
    title: 'Aptixa — Learn Smarter. Prepare Better.',
    description:
      'Interactive concept lessons, mind maps, practice questions, and exam readiness tracking.',
    url: 'https://aptixa.jyotirmayabehera.com',
    siteName: 'Aptixa',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aptixa — Learn Smarter. Prepare Better.',
    description:
      'Interactive concept lessons, mind maps, practice questions, and exam readiness tracking.',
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
        'Interactive learning and competitive examination preparation platform with concept lessons, mind maps, practice sessions, PYQs, and progress tracking.',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://aptixa.jyotirmayabehera.com/#organization',
      name: 'Aptixa',
      url: 'https://aptixa.jyotirmayabehera.com',
      description:
        'Interactive learning and competitive examination preparation platform.',
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1">
        <LandingPageClient />
      </main>
      <Footer />
    </div>
  );
}
