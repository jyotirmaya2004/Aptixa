import React from 'react';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { TreeNodeItem } from '@/app/learn/actions';
import { LearnHubClient } from '@/components/lms/LearnHubClient';

export default async function LearnIndexPage() {
  const masterBranches = getMasterBranches();

  const treeNodes: TreeNodeItem[] = masterBranches.map((b) => ({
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

  const branches = masterBranches.map((b) => ({
    id: b.id,
    serialNumber: b.serial_number,
    title: b.title,
    slug: b.slug,
    path: b.path,
    description: b.description || '',
    category: b.category || 'Curricular Branch',
    topicCount: b.children_count ?? 0,
  }));

  return (
    <LearningLayout treeNodes={treeNodes} activePath="">
      <LearnHubClient branches={branches} />
    </LearningLayout>
  );
}
