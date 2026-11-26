import React from 'react';
import { getCourses } from '@/lib/lms/service';
import { getMasterBranches } from '@/lib/courses/taxonomy';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { TreeNodeItem } from '@/app/learn/actions';
import { LearnHubClient } from '@/components/lms/LearnHubClient';

export default async function LearnIndexPage() {
  const supabaseCourses = await getCourses();

  let treeNodes: TreeNodeItem[] = [];
  if (supabaseCourses.length > 0) {
    treeNodes = supabaseCourses.map((c) => ({
      id: c.id,
      serialNumber: c.serial_number,
      slug: c.slug,
      title: c.title,
      path: c.slug,
      nodeType: 'branch',
      depth: 1,
      hasChildren: true,
      parentId: null,
    }));
  } else {
    const branches = getMasterBranches();
    treeNodes = branches.map((b) => ({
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
  }

  const branches = supabaseCourses.length > 0
    ? supabaseCourses.map((c) => ({
        id: c.id,
        serialNumber: c.serial_number,
        title: c.title,
        slug: c.slug,
        path: c.slug,
        description: c.description || '',
        category: c.category || 'Curricular Branch',
      }))
    : getMasterBranches().map((b) => ({
        id: b.id,
        serialNumber: b.serial_number,
        title: b.title,
        slug: b.slug,
        path: b.path,
        description: b.description || '',
        category: b.category || 'Curricular Branch',
      }));

  return (
    <LearningLayout treeNodes={treeNodes} activePath="">
      <LearnHubClient branches={branches} />
    </LearningLayout>
  );
}
