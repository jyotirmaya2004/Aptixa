import React from 'react';
import type { Metadata } from 'next';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserStudyPlan } from '@/lib/lms/service';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { StudyPlanClient } from '@/components/lms/study-plan/StudyPlanClient';
import { buildInterleavedStudySchedule } from '@/lib/lms/study-plan';
import { TreeNodeItem } from '@/app/learn/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Study Plan | Aptixa',
  description: 'A personalized daily study schedule aligned with your exam goals.',
};

export default async function StudyPlanPage() {
  const [branches, activePlan] = await Promise.all([
    Promise.resolve(getMasterBranches()),
    getUserStudyPlan(),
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

  const today = new Date();
  const end = new Date(today);
  end.setDate(today.getDate() + 14);
  const startDate = today.toISOString().split('T')[0]!;
  const endDate = end.toISOString().split('T')[0]!;

  const sessions =
    activePlan?.sessions && activePlan.sessions.length > 0
      ? activePlan.sessions
      : buildInterleavedStudySchedule('default-plan', {
          targetExam: 'TCS NQT, Infosys & Accenture Placement Track',
          dailyHours: 2.5,
          startDate,
          endDate,
          focusBranchSlugs: ['Reasoning Ability', 'Quantitative Aptitude'],
        });

  return (
    <LearningLayout treeNodes={treeNodes} activePath="study-plan">
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl md:text-4xl text-[#0F172A] tracking-tight font-normal leading-tight">
            Your Study Planner
          </h1>
          <p className="font-sans text-sm text-[#475569] max-w-2xl leading-relaxed">
            Your daily mix of lessons, reviews, and past questions.
          </p>
        </div>

        {/* Interactive Today's Goal & Weekly Calendar */}
        <StudyPlanClient initialSessions={sessions} startDate={startDate} />
      </div>
    </LearningLayout>
  );
}
