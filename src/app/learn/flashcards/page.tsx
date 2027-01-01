import React from 'react';
import type { Metadata } from 'next';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserProgressStore } from '@/lib/lms/user-progress';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { FlashcardDeck } from '@/components/lms/flashcard/FlashcardDeck';
import { createDefaultCurricularDecks } from '@/lib/lms/flashcard';
import { TreeNodeItem } from '@/app/learn/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Curricular Flashcards | Aptixa',
  description: 'Rapid recall decks engineered for high-yield competitive examination formulas, vocabulary, and axioms.',
};

export default async function FlashcardsDirectoryPage() {
  const [branches, progressStore] = await Promise.all([
    Promise.resolve(getMasterBranches()),
    getUserProgressStore(),
  ]);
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

  const decks = createDefaultCurricularDecks();
  const nowIso = new Date().toISOString();
  const progressByCardId = new Map(
    progressStore.flashcardProgress.map((p) => [p.flashcard_item_id, p])
  );

  return (
    <LearningLayout treeNodes={treeNodes} activePath="flashcards">
      <div className="space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5] block">
              Active Recall
            </span>
            <span className="font-mono text-[10px] text-[#1E3A8A] bg-[#F8F9FF] px-2 py-0.5 border border-[#E2E8F0]">
              Flashcard Library
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#171B3A] tracking-tight font-normal leading-tight">
            Curricular Memory Decks
          </h1>
          <p className="font-sans text-sm text-[#858B9B] max-w-2xl leading-relaxed">
            Atomic flashcards designed for rapid mental retrieval. Each card features cue associations, LaTeX notation, memory tricks, and direct SuperMemo-2 calibration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {decks.map((deck) => {
            const dueCount = (deck.cards || []).filter((card) => {
              const prog = progressByCardId.get(card.id);
              return !prog || prog.next_review_at <= nowIso;
            }).length;

            return (
              <FlashcardDeck
                key={deck.id}
                deck={deck}
                dueCardsCount={dueCount}
              />
            );
          })}
        </div>
      </div>
    </LearningLayout>
  );
}
