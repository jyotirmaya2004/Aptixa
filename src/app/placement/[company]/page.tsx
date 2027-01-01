import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getPlacementIndex,
  getPlacementQuestionsByCompany,
} from '@/lib/placement/service';
import { Footer } from '@/components/layout/Footer';
import { CompanyPracticeClient } from '@/components/placement/CompanyPracticeClient';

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

  const questions = await getPlacementQuestionsByCompany(slug);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-10 sm:py-14 lg:px-12">
        <CompanyPracticeClient
          companyName={companyName}
          companySlug={slug}
          questions={questions}
        />
      </main>
      <Footer />
    </div>
  );
}
