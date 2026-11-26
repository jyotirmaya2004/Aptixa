import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { FlashcardSessionClient } from '@/components/lms/flashcard/FlashcardSessionClient';
import { createDefaultCurricularDecks } from '@/lib/lms/flashcard';
import { TreeNodeItem } from '@/app/learn/actions';

interface FlashcardSessionPageProps {
  params: Promise<{
    deckId: string;
  }>;
}

export async function generateMetadata({ params }: FlashcardSessionPageProps): Promise<Metadata> {
  const resolved = await params;
  return {
    title: `Flashcard Session · ${resolved.deckId} | Aptixa`,
    description: 'Active spaced repetition flashcard training session.',
  };
}

export default async function FlashcardSessionPage({ params }: FlashcardSessionPageProps) {
  const resolved = await params;
  const decks = createDefaultCurricularDecks();
  const deck = decks.find((d) => d.id === resolved.deckId) || decks[0];

  if (!deck) {
    notFound();
  }

  const branches = getMasterBranches();
  const treeNodes: TreeNodeItem[] = branches.map((b) => ({
    id: b.id,
    serialNumber: b.serial_number,
    slug: b.slug,
    title: b.title,
    path: b.path,
    nodeType: b.node_type,
    depth: b.depth,
    hasChildren: true,
    parentId: null,
  }));

  return (
    <LearningLayout treeNodes={treeNodes} activePath={`flashcards/${resolved.deckId}`}>
      <div className="space-y-8">
        <div className="space-y-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            {deck.category || 'Deck Session'}
          </span>
          <h1 className="font-serif text-2xl md:text-3xl text-[#171B3A] font-normal">
            {deck.title}
          </h1>
        </div>

        <FlashcardSessionClient deck={deck} items={deck.cards || []} />
      </div>
    </LearningLayout>
  );
}
