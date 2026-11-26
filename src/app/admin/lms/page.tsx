import React from 'react';
import { createAdminClient } from '@/lib/supabase/admin';
import { LmsManagerClient } from '@/components/admin/LmsManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminLmsPage() {
  const supabase = createAdminClient();

  const [coursesRes, nodesRes, lessonsRes, methodsRes, tricksRes, questionsRes] = await Promise.all([
    supabase.from('courses').select('*').order('display_order', { ascending: true }),
    supabase.from('course_nodes').select('id, serial_number, title, slug, node_type, path').order('serial_number', { ascending: true }).limit(50),
    supabase.from('lessons').select('*').order('created_at', { ascending: false }),
    supabase.from('learning_methods').select('*').order('created_at', { ascending: false }),
    supabase.from('memory_tricks').select('*').order('created_at', { ascending: false }),
    supabase.from('questions').select('id, question_text, difficulty, status, lesson_id, course_node_id').order('created_at', { ascending: false }).limit(30),
  ]);

  return (
    <LmsManagerClient
      courses={coursesRes.data || []}
      nodes={nodesRes.data || []}
      lessons={lessonsRes.data || []}
      methods={methodsRes.data || []}
      tricks={tricksRes.data || []}
      questions={questionsRes.data || []}
    />
  );
}
