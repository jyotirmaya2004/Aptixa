import React from 'react';
import { notFound } from 'next/navigation';
import {
  getCourses,
  getCourseNodeByPath,
  getChildNodes,
  getLessonsForNode,
  getLessonWithFullContent,
  getMemoryMapsForNode,
  getScenariosForNode,
  getPYQsForNode,
  getPracticeQuestionsForNode,
} from '@/lib/lms/service';
import { NodeType, CourseNode } from '@/lib/lms/types';
import {
  findNodeByPathSegments,
  getMasterBranches,
  getAdjacentTopics,
  getDeliveryUnitContent,
} from '@/lib/courses/taxonomy';
import { buildMemoryMapFromLesson } from '@/lib/lms/memory-map';
import { BreadcrumbItem } from '@/components/lms/CourseBreadcrumb';
import { LearningLayout } from '@/components/lms/LearningLayout';
import { TreeNodeItem } from '@/app/learn/actions';
import { SyllabusNavigator } from '@/components/lms/SyllabusNavigator';
import { DirectSessionClient } from '@/components/lms/session/DirectSessionClient';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';

interface PageProps {
  params: Promise<{
    path: string[];
  }>;
}

export default async function LearnPathPage({ params }: PageProps) {
  const { path: rawPathSegments } = await params;
  const isDirectSession = rawPathSegments[rawPathSegments.length - 1] === 'session';
  const pathSegments = isDirectSession ? rawPathSegments.slice(0, -1) : rawPathSegments;
  const fullPath = pathSegments.join('/');

  // 1. Root Tree Nodes for the Left Sidebar Navigation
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

  // 2. Query Course Node from Supabase + Supplement Missing Children from Taxonomy
  let courseNode: CourseNode | null = await getCourseNodeByPath(fullPath);
  let childNodes: CourseNode[] = courseNode ? await getChildNodes(courseNode.id) : [];
  const lessons = courseNode ? await getLessonsForNode(courseNode.id) : [];
  const localFallback = findNodeByPathSegments(pathSegments);

  if (courseNode && localFallback.currentNode) {
    const existingPaths = new Set(childNodes.map((c) => c.path));
    const nonUnitFallbackChildren = (localFallback.children || []).filter(
      (c) => c.node_type !== 'unit' && !existingPaths.has(c.path)
    );
    if (nonUnitFallbackChildren.length > 0) {
      childNodes = [
        ...childNodes,
        ...nonUnitFallbackChildren.map((c) => ({
          id: c.id,
          course_id: courseNode!.course_id,
          parent_id: courseNode!.id,
          course_branch: c.course_branch,
          serial_number: c.serial_number,
          slug: c.slug,
          title: c.title,
          node_type: c.node_type as NodeType,
          depth: c.depth,
          path: c.path,
          description: c.description,
          difficulty: 'medium' as const,
          display_order: c.display_order || 0,
          is_published: true,
        })),
      ].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
    }
  }

  let isDeliveryUnitRoute = false;
  let activeUnitSlug = '';
  let fallbackDeliveryContent: { summary: string; sections: { heading: string; body: string }[] } | null = null;

  if (!courseNode) {
    if (!localFallback.currentNode) {
      notFound();
    }

    isDeliveryUnitRoute = localFallback.isDeliveryUnit;
    if (isDeliveryUnitRoute && localFallback.parentTopic) {
      activeUnitSlug = pathSegments[pathSegments.length - 1] || '01_Introduction';
      fallbackDeliveryContent = getDeliveryUnitContent(localFallback.parentTopic.title, activeUnitSlug);
    }

    const fallbackNode: CourseNode = {
      id: localFallback.currentNode.id,
      course_id: null,
      parent_id: localFallback.currentNode.parent_id,
      course_branch: localFallback.currentNode.course_branch,
      serial_number: localFallback.currentNode.serial_number,
      slug: localFallback.currentNode.slug,
      title: localFallback.currentNode.title,
      node_type: localFallback.currentNode.node_type as NodeType,
      depth: localFallback.currentNode.depth,
      path: localFallback.currentNode.path,
      description: localFallback.currentNode.description,
      difficulty: 'medium',
      display_order: localFallback.currentNode.display_order || 0,
      is_published: true,
    };
    courseNode = fallbackNode;

    const nonUnitChildren = (localFallback.children || []).filter((c) => c.node_type !== 'unit');
    if (nonUnitChildren.length > 0) {
      childNodes = nonUnitChildren.map((c) => ({
        id: c.id,
        course_id: null,
        parent_id: c.parent_id,
        course_branch: c.course_branch,
        serial_number: c.serial_number,
        slug: c.slug,
        title: c.title,
        node_type: c.node_type as NodeType,
        depth: c.depth,
        path: c.path,
        description: c.description,
        difficulty: 'medium',
        display_order: c.display_order || 0,
        is_published: true,
      }));
    } else {
      // If no non-unit children, include delivery units so all topics are visible
      const units = localFallback.deliveryUnits.length > 0
        ? localFallback.deliveryUnits
        : (localFallback.children || []).filter((c) => c.node_type === 'unit');
      childNodes = units.map((u) => ({
        id: u.id,
        course_id: null,
        parent_id: fallbackNode.id,
        course_branch: fallbackNode.course_branch,
        serial_number: u.serial_number,
        slug: u.slug,
        title: u.title,
        node_type: 'unit' as NodeType,
        depth: u.depth,
        path: u.path,
        description: u.description || `Curricular module covering ${sanitizeTitle(u.title)}`,
        difficulty: 'medium',
        display_order: u.display_order || 0,
        is_published: true,
      }));
    }
  } else {
    // If Supabase courseNode returned 0 childNodes, check taxonomy delivery units
    const supabaseNode = courseNode;
    if (childNodes.length === 0) {
      const localFallback = findNodeByPathSegments(pathSegments);
      const units = localFallback.deliveryUnits.length > 0
        ? localFallback.deliveryUnits
        : (localFallback.children || []).filter((c) => c.node_type === 'unit');
      if (units.length > 0) {
        childNodes = units.map((u) => ({
          id: u.id,
          course_id: null,
          parent_id: supabaseNode.id,
          course_branch: supabaseNode.course_branch,
          serial_number: u.serial_number,
          slug: u.slug,
          title: u.title,
          node_type: 'unit' as NodeType,
          depth: u.depth,
          path: u.path,
          description: u.description || `Curricular module covering ${sanitizeTitle(u.title)}`,
          difficulty: 'medium',
          display_order: u.display_order || 0,
          is_published: true,
        }));
      }
    }
  }

  if (!courseNode) {
    notFound();
  }

  // If this node is a leaf topic without an active database lesson, generate fallback content
  if (lessons.length === 0 && !fallbackDeliveryContent) {
    fallbackDeliveryContent = getDeliveryUnitContent(courseNode.title, '01_Introduction');
  }

  // 3. Construct Breadcrumbs
  const breadcrumbItems: BreadcrumbItem[] = [
    { title: 'Learn', href: '/learn' },
  ];
  let accumulated = '';
  for (const seg of pathSegments) {
    accumulated = accumulated ? `${accumulated}/${seg}` : seg;
    breadcrumbItems.push({
      title: sanitizeTitle(seg),
      href: `/learn/${accumulated}`,
    });
  }

  // 4. Fetch Active Lesson Content, Practice Questions, Scenarios, PYQs, and Memory Maps (Topic + Equal-Tag Retrieval)
  let activeLesson = null;
  if (lessons.length > 0 && lessons[0]) {
    activeLesson = await getLessonWithFullContent(lessons[0].id);
  }

  const descendantNodeIds = childNodes
    .filter((c) => c.node_type !== 'unit')
    .map((c) => c.id);

  // 5. Query Practice Questions, Scenarios, PYQs, and Associative Memory Maps in parallel
  const [practiceQuestions, dbMemoryMaps, scenarios, pyqs] = await Promise.all([
    getPracticeQuestionsForNode(courseNode, {
      lessonId: lessons[0]?.id,
      descendantNodeIds,
      limit: 300,
    }),
    getMemoryMapsForNode(courseNode.id),
    getScenariosForNode(courseNode.id, fullPath),
    getPYQsForNode(
      courseNode.id,
      fullPath,
      150,
      courseNode.title,
      courseNode.slug,
      descendantNodeIds
    ),
  ]);

  let memoryMap = dbMemoryMaps[0] || null;
  if (!memoryMap && activeLesson) {
    const generatedGraph = buildMemoryMapFromLesson(activeLesson);
    memoryMap = {
      id: `map-${courseNode.id}`,
      course_node_id: courseNode.id,
      lesson_id: activeLesson.id,
      title: `${sanitizeTitle(activeLesson.title)} · Concept Associations`,
      description: 'Visual map connecting primary principles, operational methods, and formula dependencies.',
      graph_data: generatedGraph,
      display_order: 1,
      is_published: true,
    };
  } else if (!memoryMap && !activeLesson && childNodes.length === 0) {
    memoryMap = {
      id: `map-${courseNode.id}`,
      course_node_id: courseNode.id,
      lesson_id: null,
      title: `${sanitizeTitle(courseNode.title)} · Core Principles`,
      description: 'Curricular associations and operational parameters.',
      graph_data: {
        nodes: [
          {
            id: 'c0',
            label: sanitizeTitle(courseNode.title),
            x: 200,
            y: 150,
            color: '#171B3A',
            depth: 0,
            description: 'Governing concept in competitive examination curricula.',
          },
          {
            id: 'n1',
            label: 'Foundations',
            x: 80,
            y: 80,
            color: '#1E3A8A',
            depth: 1,
            description: 'Core axiomatic framework and definitions.',
          },
          {
            id: 'n2',
            label: 'Methodology',
            x: 320,
            y: 80,
            color: '#D97706',
            depth: 1,
            description: 'Standard solving procedure.',
          },
          {
            id: 'n3',
            label: 'Shortcuts',
            x: 200,
            y: 240,
            color: '#059669',
            depth: 2,
            description: 'Mental-math identities.',
          },
        ],
        edges: [
          { from: 'c0', to: 'n1', label: 'governs' },
          { from: 'c0', to: 'n2', label: 'implements' },
          { from: 'n2', to: 'n3', label: 'optimizes' },
        ],
      },
      display_order: 1,
      is_published: true,
    };
  }

  // 6. Sequential Adjacent Topic Navigation
  const { prev: prevTopic, next: nextTopic } = getAdjacentTopics(fullPath);
  const cleanHeaderTitle = sanitizeTitle(courseNode.title);

  // If visited via dedicated session route (/session)
  if (isDirectSession) {
    return (
      <DirectSessionClient
        topicTitle={cleanHeaderTitle}
        topicPath={fullPath}
        courseNode={courseNode}
        activeLesson={activeLesson}
        memoryMap={memoryMap}
        scenarios={scenarios}
        pyqs={pyqs}
        practiceQuestions={practiceQuestions}
        fallbackDeliveryContent={fallbackDeliveryContent}
      />
    );
  }

  return (
    <LearningLayout
      treeNodes={treeNodes}
      activePath={fullPath}
      tocSections={[]}
      prevTopic={prevTopic}
      nextTopic={nextTopic}
    >
      <div className="w-full">
        {/* Hierarchy Navigator: Branches, Subjects, Chapters, and Leaf Topics with Integrated Study Mode */}
        <SyllabusNavigator
          childNodes={childNodes}
          parentTitle={cleanHeaderTitle}
          parentPath={fullPath}
          parentType={courseNode.node_type}
          courseNode={courseNode}
          activeLesson={activeLesson}
          memoryMap={memoryMap}
          scenarios={scenarios}
          pyqs={pyqs}
          practiceQuestions={practiceQuestions}
          breadcrumbs={breadcrumbItems}
          fallbackDeliveryContent={fallbackDeliveryContent}
          nextTopic={nextTopic}
          prevTopic={prevTopic}
        />
      </div>
    </LearningLayout>
  );
}
