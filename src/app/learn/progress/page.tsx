import React from 'react';
import type { Metadata } from 'next';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserWeakTopics } from '@/lib/lms/service';
import { getUserProgressStore } from '@/lib/lms/user-progress';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { BranchHeatmap, BranchMasteryData } from '@/components/lms/progress/BranchHeatmap';
import { WeakTopicRadar } from '@/components/lms/progress/WeakTopicRadar';
import { StreakBadge } from '@/components/lms/progress/StreakBadge';
import { TreeNodeItem } from '@/app/learn/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'My Progress & Topic Mastery | Aptixa',
  description: 'Track your subject progress, syllabus coverage, and topics that need extra practice.',
};

function computeActivityStreaks(isoDates: string[]): { current: number; longest: number } {
  const daySet = new Set(
    isoDates
      .map((d) => d.split('T')[0])
      .filter((d): d is string => Boolean(d))
  );
  if (daySet.size === 0) return { current: 0, longest: 0 };

  const sortedDays = Array.from(daySet).sort();
  let longest = 1;
  let run = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    const prev = new Date(`${sortedDays[i - 1]}T00:00:00Z`).getTime();
    const curr = new Date(`${sortedDays[i]}T00:00:00Z`).getTime();
    if (curr - prev === 86_400_000) {
      run++;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }

  let current = 0;
  const cursor = new Date();
  cursor.setUTCHours(0, 0, 0, 0);
  const todayStr = cursor.toISOString().split('T')[0]!;
  if (!daySet.has(todayStr)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  while (daySet.has(cursor.toISOString().split('T')[0]!)) {
    current++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return { current, longest };
}

export default async function LearnProgressPage() {
  const [rawBranches, weakTopics, progressStore] = await Promise.all([
    Promise.resolve(getMasterBranches()),
    getUserWeakTopics(),
    getUserProgressStore().catch(() => ({
      questionAttempts: [],
      lessonProgress: [],
      topicProgress: [],
      flashcardProgress: [],
      revisionSchedules: [],
      studyPlans: [],
    })),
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

  const activityDates: string[] = [
    ...progressStore.questionAttempts.map((a) => a.created_at),
    ...progressStore.lessonProgress.map((l) => l.last_accessed_at),
    ...progressStore.flashcardProgress
      .map((f) => f.last_reviewed_at)
      .filter((d): d is string => Boolean(d)),
  ];
  const streaks = computeActivityStreaks(activityDates);

  const branchMastery: BranchMasteryData[] = rawBranches.map((b) => {
    const branchTopics = progressStore.topicProgress.filter(
      (t) =>
        (t.path || '').startsWith(b.path) ||
        (t.discipline || '').toLowerCase() === (b.title || '').toLowerCase()
    );
    const totalTopics = Math.max(b.children?.length || 0, branchTopics.length, 1);
    const completedTopics = branchTopics.filter((t) => t.mastery_score >= 70).length;
    const avgMastery =
      branchTopics.length > 0
        ? Math.round(
            branchTopics.reduce((sum, t) => sum + t.mastery_score, 0) / branchTopics.length
          )
        : 0;

    return {
      slug: b.slug,
      title: b.title,
      serialNumber: b.serial_number,
      totalTopics,
      completedTopics,
      masteryPercentage: avgMastery,
    };
  });

  return (
    <LearningLayout treeNodes={treeNodes} activePath="progress">
      <div className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#5F6475] block">
              Progress Overview
            </span>
            <h1 className="font-serif text-3xl md:text-4xl text-[#0F172A] tracking-tight font-normal leading-tight">
              Your Learning Progress
            </h1>
            <p className="font-sans text-sm text-[#475569] max-w-2xl leading-relaxed">
              See how you&apos;re doing across all 10 subjects. Track what you&apos;ve mastered, check your accuracy, and spot weak areas before your exams.
            </p>
          </div>

          <StreakBadge
            currentStreakDays={streaks.current}
            longestStreakDays={streaks.longest}
          />
        </div>

        {/* Priority Weak Topic Alert Radar */}
        <WeakTopicRadar weakTopics={weakTopics} />

        {/* Discipline Heatmap */}
        <BranchHeatmap branches={branchMastery} />
      </div>
    </LearningLayout>
  );
}
