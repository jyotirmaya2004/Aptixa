import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserProgressStore } from '@/lib/lms/user-progress';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { TreeNodeItem } from '@/app/learn/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Daily Revision | Aptixa',
  description: 'Topics and concepts scheduled for review today so you remember them longer.',
};

function formatRelativeDays(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const days = Math.max(0, Math.floor(diffMs / 86_400_000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

export default async function RevisionQueuePage() {
  const [branches, progressStore] = await Promise.all([
    Promise.resolve(getMasterBranches()),
    getUserProgressStore().catch(() => ({
      questionAttempts: [],
      lessonProgress: [],
      topicProgress: [],
      flashcardProgress: [],
      revisionSchedules: [],
      studyPlans: [],
    })),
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

  const nowIso = new Date().toISOString();
  const dueSchedules = progressStore.revisionSchedules
    .filter((r) => r.next_review_at <= nowIso)
    .sort((a, b) => a.next_review_at.localeCompare(b.next_review_at));

  const dueConcepts =
    dueSchedules.length > 0
      ? dueSchedules.map((r, idx) => ({
          id: `${r.lesson_id || 'lesson'}-${idx}`,
          title: (r.lesson_id || 'Lesson').replace(/[-_]+/g, ' '),
          discipline: (r.course_node_id || '').split('/')[0]?.replace(/^\d+_/, '').replace(/_/g, ' ') || 'Curriculum',
          path: r.course_node_id || '',
          lastReviewed: formatRelativeDays(r.last_reviewed_at),
          repetition: r.repetition_number,
          easeFactor: Number((r.ease_factor ?? 2.5).toFixed(2)),
        }))
      : [
          {
            id: 'rev-1',
            title: 'Categorical Syllogisms: Venn & Analytical Rules',
            discipline: 'Reasoning Ability',
            path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism',
            lastReviewed: 'Starter item',
            repetition: 2,
            easeFactor: 2.5,
          },
          {
            id: 'rev-2',
            title: 'Train Kinematics: Relative Velocity & Stationary Objects',
            discipline: 'Quantitative Aptitude',
            path: '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
            lastReviewed: 'Starter item',
            repetition: 3,
            easeFactor: 2.6,
          },
          {
            id: 'rev-3',
            title: 'Time & Work: Efficiency Ratios & Alternate Day Cycles',
            discipline: 'Quantitative Aptitude',
            path: '02_Quantitative_Aptitude/03_Time_and_Work/Work_Efficiency',
            lastReviewed: 'Starter item',
            repetition: 1,
            easeFactor: 2.4,
          },
        ];

  return (
    <LearningLayout treeNodes={treeNodes} activePath="revision">
      <div className="space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#5F6475] block">
              Daily Review
            </span>
            <span className="font-mono text-[10px] text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded-md">
              {dueSchedules.length > 0
                ? `${dueSchedules.length} ${dueSchedules.length === 1 ? 'Topic' : 'Topics'} Due Today`
                : `${dueConcepts.length} Sample Topics`}
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#0F172A] tracking-tight font-normal leading-tight">
            Today&apos;s Revision
          </h1>
          <p className="font-sans text-sm text-[#475569] max-w-2xl leading-relaxed">
            Reviewing topics right before you&apos;re likely to forget them helps lock them into long-term memory with less effort.
          </p>
        </div>

        <div className="space-y-4">
          {dueConcepts.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-none"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5F6475]">
                    {item.discipline}
                  </span>
                  <span className="font-mono text-[10px] text-[#475569] flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    Last seen {item.lastReviewed}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-[#0F172A] font-medium">
                  {item.title}
                </h3>
              </div>

              <Link
                href={`/learn/${item.path}`}
                className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] transition-none inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0"
              >
                <span>Start Revision</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </LearningLayout>
  );
}
