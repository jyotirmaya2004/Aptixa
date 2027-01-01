import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedTopicBySlug } from '@/lib/concept-slides/service';
import ConceptSlideViewer from '@/components/concept-slides/ConceptSlideViewer';
import {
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
  getStaticCourseNodeByPath,
  getStaticChildNodes,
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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { path: rawPathSegments } = await params;
  if (rawPathSegments.length === 1 && rawPathSegments[0]) {
    const deck = await getPublishedTopicBySlug(rawPathSegments[0]);
    if (deck) {
      return {
        title: `${deck.topic.title} — Concept Slides | Aptixa`,
        description: deck.topic.description,
        openGraph: {
          title: `${deck.topic.title} — Concept Slides | Aptixa`,
          description: deck.topic.description,
          type: 'article',
        },
      };
    }
  }
  return {
    title: 'Learn | Aptixa',
  };
}

export default async function LearnPathPage({ params }: PageProps) {
  const { path: rawPathSegments } = await params;

  if (rawPathSegments.length === 1 && rawPathSegments[0]) {
    const deck = await getPublishedTopicBySlug(rawPathSegments[0]);
    if (deck) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: deck.topic.title,
        description: deck.topic.description,
        educationalLevel: deck.topic.exam_category,
        learningResourceType: 'Presentation',
      };
      return (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <ConceptSlideViewer topic={deck.topic} slides={deck.slides} backHref="/learn" />
        </>
      );
    }
  }
  const isSessionSuffix = rawPathSegments[rawPathSegments.length - 1] === 'session';
  const pathSegments = isSessionSuffix ? rawPathSegments.slice(0, -1) : rawPathSegments;
  const isDirectSession =
    isSessionSuffix ||
    pathSegments.length >= 3;
  const fullPath = pathSegments.join('/');

  // 1. Instant Static Taxonomy Resolution (Zero DB Round-Trips for Folder Structure)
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

  // Resolve current node statically from indexed memory
  const localFallback = findNodeByPathSegments(pathSegments);
  const staticNode = getStaticCourseNodeByPath(fullPath) || (localFallback.currentNode ? {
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
    difficulty: 'medium' as const,
    display_order: localFallback.currentNode.display_order || 0,
    is_published: true,
  } : null);

  if (!staticNode) {
    notFound();
  }

  const courseNode: CourseNode = {
    id: staticNode.id,
    course_id: null,
    parent_id: staticNode.parent_id,
    course_branch: staticNode.course_branch,
    serial_number: staticNode.serial_number,
    slug: staticNode.slug,
    title: staticNode.title,
    node_type: staticNode.node_type as NodeType,
    depth: staticNode.depth,
    path: staticNode.path,
    description: staticNode.description,
    difficulty: 'medium',
    display_order: staticNode.display_order || 0,
    is_published: true,
  };

  // Resolve child nodes statically
  let rawChildNodes = getStaticChildNodes(courseNode.id);
  if (rawChildNodes.length === 0 && localFallback.children && localFallback.children.length > 0) {
    rawChildNodes = localFallback.children;
  }

  let childNodes: CourseNode[] = rawChildNodes.map((c) => ({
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
    description: c.description || `Curricular module covering ${sanitizeTitle(c.title)}`,
    difficulty: 'medium',
    display_order: c.display_order || 0,
    is_published: true,
  }));

  // When a chapter/node has dedicated subtopics, hide legacy boilerplate `unit` nodes
  if (childNodes.some((c) => c.node_type !== 'unit')) {
    childNodes = childNodes.filter((c) => c.node_type !== 'unit');
  }

  const isLeafTopicNode =
    childNodes.length > 0 && childNodes.every((c) => c.node_type === 'unit');
  const shouldOpenDirectSession = isDirectSession || isLeafTopicNode;

  let isDeliveryUnitRoute = false;
  let activeUnitSlug = '';
  let fallbackDeliveryContent: { summary: string; sections: { heading: string; body: string }[] } | null = null;

  if (localFallback.isDeliveryUnit && localFallback.parentTopic) {
    isDeliveryUnitRoute = true;
    activeUnitSlug = pathSegments[pathSegments.length - 1] || '01_Introduction';
    fallbackDeliveryContent = getDeliveryUnitContent(localFallback.parentTopic.title, activeUnitSlug);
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

  // 4. Fetch Active Study Lesson & Assessment Data
  // EXACT REQUIREMENT: Only the study session (/session) fetches questions and lessons from the database.
  // Standard navigation (clicking on chapters, subjects, analogy, topics) renders purely from static taxonomy at 0ms latency.
  let lessons: import('@/lib/lms/types').Lesson[] = [];
  let activeLesson = null;
  let practiceQuestions: import('@/components/lms/practice/LessonPracticeEngine').PracticeQuestionItem[] = [];
  let dbMemoryMaps: import('@/lib/lms/types').MemoryMap[] = [];
  let scenarios: import('@/lib/lms/types').ScenarioExample[] = [];
  let pyqs: import('@/components/lms/practice/PYQPracticePanel').PYQItem[] = [];

  if (shouldOpenDirectSession) {
    lessons = await getLessonsForNode(courseNode.id, fullPath);
    if (lessons.length > 0 && lessons[0]) {
      activeLesson = await getLessonWithFullContent(lessons[0].id);
    }

    const descendantNodeIds = childNodes
      .filter((c) => c.node_type !== 'unit')
      .map((c) => c.id);

    [practiceQuestions, dbMemoryMaps, scenarios, pyqs] = await Promise.all([
      getPracticeQuestionsForNode(courseNode, {
        lessonId: lessons[0]?.id,
        descendantNodeIds,
        limit: 300,
      }),
      getMemoryMapsForNode(courseNode.id, fullPath),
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
  }

  // If this node is a leaf topic without an active database lesson, generate fallback content
  if (lessons.length === 0 && !fallbackDeliveryContent) {
    fallbackDeliveryContent = getDeliveryUnitContent(courseNode.title, '01_Introduction');
  }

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

  // If visited via dedicated session route (/session) or leaf topic
  if (shouldOpenDirectSession) {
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
