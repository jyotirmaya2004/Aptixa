import React from 'react';
import type { Metadata } from 'next';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserWeakTopics } from '@/lib/lms/service';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { BranchHeatmap, BranchMasteryData } from '@/components/lms/progress/BranchHeatmap';
import { WeakTopicRadar } from '@/components/lms/progress/WeakTopicRadar';
import { StreakBadge } from '@/components/lms/progress/StreakBadge';
import { TreeNodeItem } from '@/app/learn/actions';

export const metadata: Metadata = {
  title: 'Curriculum Progress & Topic Mastery | Aptixa',
  description: 'Detailed discipline heatmaps, syllabus coverage metrics, and priority weak topic radars.',
};

export default async function LearnProgressPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [rawBranches, weakTopics] = await Promise.all([
    Promise.resolve(getMasterBranches()),
    getUserWeakTopics(user?.id),
  ]);

  const treeNodes: TreeNodeItem[] = rawBranches.map((b) => ({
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

  const branchMastery: BranchMasteryData[] = rawBranches.map((b, idx) => {
    // Deterministic mock mastery distribution for portfolio demonstration
    const mockCompleted = [12, 18, 9, 22, 14, 16, 8, 11, 7, 5][idx % 10] || 10;
    const mockTotal = [24, 25, 20, 30, 22, 20, 15, 18, 12, 10][idx % 10] || 20;
    const pct = Math.round((mockCompleted / mockTotal) * 100);

    return {
      slug: b.slug,
      title: b.title,
      serialNumber: b.serial_number,
      totalTopics: mockTotal,
      completedTopics: mockCompleted,
      masteryPercentage: pct,
    };
  });

  return (
    <LearningLayout treeNodes={treeNodes} activePath="progress">
      <div className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5] block">
              Syllabus Dossier
            </span>
            <h1 className="font-serif text-3xl md:text-4xl text-[#171B3A] tracking-tight font-normal leading-tight">
              Curriculum Mastery Dossier
            </h1>
            <p className="font-sans text-sm text-[#858B9B] max-w-2xl leading-relaxed">
              Consolidated evaluation across all 10 curricular branches. Tracks topic retention, question accuracy, and identifies high-risk gaps prior to examination sittings.
            </p>
          </div>

          <StreakBadge currentStreakDays={7} longestStreakDays={14} />
        </div>

        {/* Priority Weak Topic Alert Radar */}
        <WeakTopicRadar weakTopics={weakTopics} />

        {/* Discipline Heatmap */}
        <BranchHeatmap branches={branchMastery} />
      </div>
    </LearningLayout>
  );
}
