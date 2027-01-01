import React from 'react';
import type { Metadata } from 'next';
import { getAllPYQs } from '@/lib/lms/service';
import { getAllTags } from '@/lib/question-bank/service';
import { Footer } from '@/components/layout/Footer';
import { PyqArchiveClient } from '@/components/pyq/PyqArchiveClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Previous Year Questions (PYQ) Archive — Aptixa',
  description:
    'Browse, filter by topic tags, and practice verified Previous Year Questions from TCS NQT, Infosys, Accenture, Wipro, Capgemini, AMCAT, and CoCubes placement drives.',
};

interface PyqPageProps {
  searchParams: Promise<{
    tag?: string;
    exam?: string;
    year?: string;
  }>;
}

export default async function PyqArchivePage({ searchParams }: PyqPageProps) {
  const sp = await searchParams;
  const [pyqs, allTags] = await Promise.all([
    getAllPYQs({ limit: 250 }),
    getAllTags(),
  ]);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-10 sm:py-14 lg:px-12">
        <PyqArchiveClient
          initialPyqs={pyqs}
          allTags={allTags}
          initialTag={sp.tag || 'all'}
          initialExam={sp.exam || 'all'}
          initialYear={sp.year || 'all'}
        />
      </main>
      <Footer />
    </div>
  );
}
