import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { getUserStudyPlan } from '@/lib/lms/service';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { StudyPlanCalendar } from '@/components/lms/study-plan/StudyPlanCalendar';
import { DailySessionCard } from '@/components/lms/study-plan/DailySessionCard';
import { buildInterleavedStudySchedule } from '@/lib/lms/study-plan';
import { TreeNodeItem } from '@/app/learn/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Strategic Study Plan | Aptixa',
  description: 'AI-calibrated, interleaved study schedule aligning syllabus topics with competitive examination targets.',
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

  const todaySession =
    sessions.find((s) => s.scheduled_date >= startDate && !s.is_completed) || sessions[0];

  return (
    <LearningLayout treeNodes={treeNodes} activePath="study-plan">
      <div className="space-y-10">
        {/* Editorial Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A3A8B5] block">
              Curriculum Orchestration
            </span>
            <span className="font-mono text-[10px] text-[#059669] bg-[#ECFDF5] px-2 py-0.5 border border-[#A7F3D0]">
              Interleaved Schedule
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#171B3A] tracking-tight font-normal leading-tight">
            Competitive Examination Study Planner
          </h1>
          <p className="font-sans text-sm text-[#858B9B] max-w-2xl leading-relaxed">
            A scientifically paced syllabus pacing engine. Interleaves new theoretical acquisition with spaced repetition and authentic previous-year question drills to maximize long-term retention.
          </p>
        </div>

        {/* Priority Today Target */}
        {todaySession && (
          <div className="space-y-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
              Today&apos;s Immediate Task
            </span>
            <DailySessionCard session={todaySession} />
          </div>
        )}

        {/* Weekly Calendar */}
        <StudyPlanCalendar sessions={sessions.slice(0, 7)} />

        {/* Methodology Footer */}
        <div className="p-5 border border-[#E5E7EB] bg-[#F8F9FF] flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#1E3A8A] font-semibold block">
              Pedagogical Framework
            </span>
            <p className="font-sans text-xs text-[#858B9B] leading-relaxed">
              Every day balances 60% fresh conceptual mastery with 40% retrieval practice, based on the SuperMemo-2 (SM-2) algorithm. This prevents the Ebbinghaus forgetting curve without causing study burnout.
            </p>
          </div>
        </div>
      </div>
    </LearningLayout>
  );
}
