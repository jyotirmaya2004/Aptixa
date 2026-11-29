'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ImmersiveLearningSession } from './ImmersiveLearningSession';
import { Lesson, ScenarioExample, MemoryMap, CourseNode } from '@/lib/lms/types';
import { PYQItem } from '../practice/PYQPracticePanel';
import { PracticeQuestionItem } from '../practice/LessonPracticeEngine';
import { FallbackUnitContent } from '../InteractiveLessonTemplate';

interface DirectSessionClientProps {
  topicTitle: string;
  topicPath: string;
  courseNode: CourseNode;
  activeLesson: Lesson | null;
  memoryMap: MemoryMap | null;
  scenarios: ScenarioExample[];
  pyqs: PYQItem[];
  practiceQuestions: PracticeQuestionItem[];
  fallbackDeliveryContent?: FallbackUnitContent | null;
}

export function DirectSessionClient(props: DirectSessionClientProps) {
  const router = useRouter();

  const handleExit = () => {
    // Clean topic path (strip trailing /session if present)
    const cleanTopicPath = props.topicPath.replace(/\/session$/, '');

    const branchSlug = cleanTopicPath.split('/')[0];
    if (branchSlug && cleanTopicPath.includes('/')) {
      router.push(`/learn/${branchSlug}`);
      return;
    }

    // If currently on a /session route, navigate back to the standard topic overview
    if (typeof window !== 'undefined' && window.location.pathname.endsWith('/session')) {
      router.push(`/learn/${cleanTopicPath}`);
    } else {
      // Navigate to the parent directory
      const segments = cleanTopicPath.split('/');
      const parentPath = segments.slice(0, -1).join('/');
      router.push(parentPath ? `/learn/${parentPath}` : '/learn');
    }
  };

  return (
    <ImmersiveLearningSession
      {...props}
      topicPath={props.topicPath.replace(/\/session$/, '')}
      onExit={handleExit}
    />
  );
}
