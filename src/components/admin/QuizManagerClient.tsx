'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import type { Quiz } from '@/types/quiz';
import type { Topic } from '@/types/question';
import { createQuizAction } from '@/app/admin/actions';
import {
  ListOrdered,
  Plus,
  Play,
  Clock,
  Award,
} from 'lucide-react';

interface QuizManagerClientProps {
  initialQuizzes: Quiz[];
  topics: Topic[];
}

export function QuizManagerClient({ initialQuizzes, topics }: QuizManagerClientProps) {
  const [quizzes, setQuizzes] = useState<Quiz[]>(initialQuizzes);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const [duration, setDuration] = useState(15);
  const [isPending, startTransition] = useTransition();

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    startTransition(async () => {
      const res = await createQuizAction({
        title: title.trim(),
        description: description.trim() || undefined,
        topicId: selectedTopicId || undefined,
        questionCount,
        duration,
      });

      if (res.success && res.quiz) {
        setQuizzes((prev) => [res.quiz!, ...prev]);
        setShowCreateModal(false);
        setTitle('');
        setDescription('');
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <ListOrdered size={14} aria-hidden="true" />
            <span>Assessment Orchestration</span>
          </div>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A] mt-1">
            Quiz & Assessment Management
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Build subject-wise, topic-wise, and timed tests powered by published questions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-colors shrink-0"
        >
          <Plus size={16} aria-hidden="true" />
          <span>New Assessment</span>
        </button>
      </div>

      {/* Quizzes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-6 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Published Assessment
                </span>
                <span className="text-xs text-slate-400">
                  {(quiz.questions || []).length} MCQs
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#0F172A]">
                {quiz.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2">
                {quiz.description || 'Standard competitive assessment paper.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 font-medium">
                  <Clock size={14} className="text-slate-400" aria-hidden="true" />
                  <span>{quiz.duration} mins</span>
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <Award size={14} className="text-slate-400" aria-hidden="true" />
                  <span>{quiz.total_marks} Marks</span>
                </span>
              </div>

              <Link
                href={`/quiz/${quiz.id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#1E293B] transition-colors"
              >
                <Play size={12} fill="currentColor" aria-hidden="true" />
                <span>Launch Test</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateQuiz}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-black/10 space-y-5"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Orchestrate Dynamic Paper
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                Create New Assessment
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Assessment Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Diagnostic Arithmetic Benchmark 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 text-[#0F172A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Target Topic (Optional - or Random from All)
                </label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 text-[#0F172A]"
                >
                  <option value="">All Curricular Topics (Mixed)</option>
                  {topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Question Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(parseInt(e.target.value, 10) || 5)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 text-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value, 10) || 15)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 text-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief instructions or examination syllabus..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 text-sm rounded-xl border border-slate-200 text-[#0F172A] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-5 py-2 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm disabled:opacity-50"
              >
                {isPending ? 'Generating Paper...' : 'Assemble Paper'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
