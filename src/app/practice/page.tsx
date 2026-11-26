import { getBooks, getCategories } from '@/lib/data';
import { getAllTags } from '@/lib/question-bank/service';
import { PracticeCustomizerClient } from './PracticeCustomizerClient';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Custom Practice Studio & Assessment Configurator — Aptixa',
  description:
    'Customizable placement evaluation practice studio. Tailor question topics, tags, PYQ mode, volume, difficulty ratings, and timer pacing to match your competitive readiness.',
};

export default async function PracticePage() {
  const [books, categories, tags] = await Promise.all([
    getBooks(),
    getCategories(),
    getAllTags(),
  ]);

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1">
        <PracticeCustomizerClient books={books} categories={categories} tags={tags} />
      </main>
      <Footer />
    </div>
  );
}
