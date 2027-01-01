import React from 'react';
import type { Metadata } from 'next';
import { getPlacementIndex } from '@/lib/placement/service';
import { Footer } from '@/components/layout/Footer';
import { PlacementHubClient } from '@/components/placement/PlacementHubClient';

export const metadata: Metadata = {
  title: 'Placement Practice & Quizzes | Aptixa',
  description:
    'Practice company-specific aptitude, logical reasoning, and technical MCQs and take timed quizzes for TCS, Infosys, Accenture, Wipro, Capgemini, AMCAT, and more.',
};

export default async function PlacementPage() {
  const index = await getPlacementIndex();

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-10 sm:py-14 lg:px-12">
        <PlacementHubClient
          companies={index.companies}
          totalQuestions={index.totalQuestions}
        />
      </main>
      <Footer />
    </div>
  );
}
