import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { TreeNodeItem } from '@/app/learn/actions';

export const metadata: Metadata = {
  title: 'Spaced Revision Queue | Aptixa',
  description: 'Concepts and topics scheduled for SuperMemo-2 (SM-2) memory retrieval review today.',
};

export default function RevisionQueuePage() {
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

  const dueConcepts = [
    {
      id: 'rev-1',
      title: 'Categorical Syllogisms: Venn & Analytical Rules',
      discipline: 'Reasoning Ability',
      path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism',
      lastReviewed: '4 days ago',
      repetition: 2,
      easeFactor: 2.5,
    },
    {
      id: 'rev-2',
      title: 'Train Kinematics: Relative Velocity & Stationary Objects',
      discipline: 'Quantitative Aptitude',
      path: '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
      lastReviewed: '6 days ago',
      repetition: 3,
      easeFactor: 2.6,
    },
    {
      id: 'rev-3',
      title: 'Harappan Town Planning, Citadel Architecture & Drainage Systems',
      discipline: 'General Studies',
      path: '04_General_Studies/01_Indian_History/01_Ancient_Indian_History/Indus_Valley_Civilization/Town_Planning',
      lastReviewed: '1 day ago',
      repetition: 1,
      easeFactor: 2.4,
    },
  ];

  return (
    <LearningLayout treeNodes={treeNodes} activePath="revision">
      <div className="space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5] block">
              Memory Maintenance
            </span>
            <span className="font-mono text-[10px] text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 border border-[#FDE68A]">
              3 Concepts Due Today
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#171B3A] tracking-tight font-normal leading-tight">
            Active Revision Queue
          </h1>
          <p className="font-sans text-sm text-[#858B9B] max-w-2xl leading-relaxed">
            The SuperMemo-2 (SM-2) algorithm calculates the precise moment before forgetting occurs. Revising these modules now cements neural associations with minimal cognitive effort.
          </p>
        </div>

        <div className="space-y-4">
          {dueConcepts.map((item) => (
            <div
              key={item.id}
              className="p-5 border border-[#E5E7EB] bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-[#171B3A] transition-none"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
                    {item.discipline}
                  </span>
                  <span className="font-mono text-[10px] text-[#858B9B] flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    Last seen {item.lastReviewed}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-[#171B3A] font-medium">
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 font-mono text-[10px] text-[#858B9B] pt-0.5">
                  <span>Repetition #{item.repetition}</span>
                  <span>Ease Factor: {item.easeFactor}</span>
                </div>
              </div>

              <Link
                href={`/learn/${item.path}`}
                className="px-4 py-2 border border-[#171B3A] text-xs font-mono uppercase tracking-wider text-[#171B3A] hover:bg-[#171B3A] hover:text-white transition-none inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0"
              >
                <span>Launch Revision</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </LearningLayout>
  );
}
