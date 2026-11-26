'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import type { Question, QuestionTag, Subject, Topic, QuestionStatus } from '@/types/question';
import { MathRenderer } from '@/components/ui/MathRenderer';
import {
  Plus,
  UploadCloud,
  Sparkles,
  Search,
  Copy,
  Eye,
  Pencil,
  CheckCircle,
  HelpCircle,
  X,
  Tag as TagIcon,
  Award,
} from 'lucide-react';
import { updateQuestionStatusAction, duplicateQuestionAction } from '@/app/admin/actions';
import { QuestionEditModal } from '@/components/admin/QuestionEditModal';

interface QuestionsManagerClientProps {
  initialQuestions: Question[];
  totalCount: number;
  subjects: Subject[];
  topics: Topic[];
  availableTags?: QuestionTag[];
}

export function QuestionsManagerClient({
  initialQuestions,
  totalCount,
  subjects,
  topics,
  availableTags = [],
}: QuestionsManagerClientProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [selectedPyqFilter, setSelectedPyqFilter] = useState<'all' | 'pyq' | 'practice'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewQuestion, setPreviewQuestion] = useState<Question | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [isPending, startTransition] = useTransition();

  // Metrics
  const publishedCount = questions.filter((q) => q.status === 'published').length;
  const inReviewCount = questions.filter((q) => q.status === 'pending_review').length;
  const draftsCount = questions.filter((q) => q.status === 'draft').length;

  // Filtered Questions
  const filteredQuestions = questions.filter((q) => {
    if (selectedSubject !== 'all') {
      const topic = topics.find((t) => t.id === q.topic_id);
      if (topic && topic.subject_id !== selectedSubject) return false;
    }
    if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
    if (selectedStatus !== 'all' && q.status !== selectedStatus) return false;
    if (selectedTag !== 'all') {
      const hasTag = (q.tags || []).some((t) => t.slug === selectedTag);
      if (!hasTag) return false;
    }
    if (selectedPyqFilter === 'pyq' && !q.is_pyq) return false;
    if (selectedPyqFilter === 'practice' && q.is_pyq) return false;
    if (searchQuery.trim()) {
      const needle = searchQuery.toLowerCase();
      const qText = q.question_text.toLowerCase();
      const tagMatch = (q.tags || []).some((t) => t.name.toLowerCase().includes(needle));
      if (!qText.includes(needle) && !tagMatch) return false;
    }
    return true;
  });

  const handleDuplicate = (id: string) => {
    startTransition(async () => {
      const res = await duplicateQuestionAction(id);
      if (res.success && res.question) {
        setQuestions((prev) => [res.question!, ...prev]);
      }
    });
  };

  const handleStatusChange = (id: string, newStatus: QuestionStatus) => {
    startTransition(async () => {
      const res = await updateQuestionStatusAction(id, newStatus);
      if (res.success) {
        setQuestions((prev) =>
          prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
        );
        if (previewQuestion && previewQuestion.id === id) {
          setPreviewQuestion((prev) => prev ? { ...prev, status: newStatus } : null);
        }
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Header & Fast Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Question Bank Repository
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Centralized validation, review lifecycle, and assessment delivery pipeline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/questions/new"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-all"
          >
            <Plus size={16} aria-hidden="true" />
            <span>Create Question</span>
          </Link>
          <Link
            href="/admin/imports"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            <UploadCloud size={16} aria-hidden="true" />
            <span>Bulk Ingestion</span>
          </Link>
          <Link
            href="/admin/ai-generator"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 text-amber-900 text-sm font-semibold hover:bg-amber-500/20 transition-colors"
          >
            <Sparkles size={16} className="text-amber-600" aria-hidden="true" />
            <span>AI Generator</span>
          </Link>
        </div>
      </div>

      {/* Metrics Docket */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total In Bank</div>
          <div className="mt-2 text-3xl font-serif font-bold text-[#0F172A]">{totalCount}</div>
          <div className="text-xs text-slate-500 mt-1">Across all tracks & stages</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Published</div>
          <div className="mt-2 text-3xl font-serif font-bold text-emerald-700">{publishedCount}</div>
          <div className="text-xs text-slate-500 mt-1">Live in assessment engine</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-600">Pending Review</div>
          <div className="mt-2 text-3xl font-serif font-bold text-amber-700">{inReviewCount}</div>
          <div className="text-xs text-slate-500 mt-1">Awaiting editorial signoff</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Drafts</div>
          <div className="mt-2 text-3xl font-serif font-bold text-slate-700">{draftsCount}</div>
          <div className="text-xs text-slate-500 mt-1">Incomplete or staged</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search stem, options, formulas or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Subject Selector */}
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
            aria-label="Filter by Subject"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          {/* Difficulty Selector */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
            aria-label="Filter by Difficulty"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          {/* Tag Selector */}
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
            aria-label="Filter by Tag"
          >
            <option value="all">All Tags</option>
            {availableTags.map((t) => (
              <option key={t.id} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>

          {/* PYQ Filter */}
          <select
            value={selectedPyqFilter}
            onChange={(e) => setSelectedPyqFilter(e.target.value as 'all' | 'pyq' | 'practice')}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
            aria-label="Filter by PYQ"
          >
            <option value="all">All Types</option>
            <option value="pyq">PYQs Only</option>
            <option value="practice">Practice Only</option>
          </select>

          {/* Status Selector */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none"
            aria-label="Filter by Status"
          >
            <option value="all">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="pending_review">Pending Review</option>
            <option value="approved">Approved</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Question Table / Directory */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs overflow-hidden">
        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center">
            <HelpCircle size={40} className="mx-auto text-slate-300" aria-hidden="true" />
            <h3 className="font-serif text-lg font-bold text-[#0F172A] mt-3">No matching questions</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              No questions found matching your filter criteria. Adjust your search or create a new question.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredQuestions.map((q) => {
              const topic = topics.find((t) => t.id === q.topic_id);
              const subject = topic ? subjects.find((s) => s.id === topic.subject_id) : null;

              return (
                <div key={q.id} className="p-5 hover:bg-slate-50/60 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    {/* Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {subject && (
                        <span className="font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                          {subject.name}
                        </span>
                      )}
                      {topic && (
                        <span className="text-slate-500 bg-slate-100/80 px-2 py-0.5 rounded-md">
                          {topic.name}
                        </span>
                      )}
                      <span className={`px-2 py-0.5 rounded-md font-medium capitalize ${
                        q.difficulty === 'easy' ? 'text-emerald-700 bg-emerald-50' :
                        q.difficulty === 'medium' ? 'text-amber-700 bg-amber-50' :
                        'text-rose-700 bg-rose-50'
                      }`}>
                        {q.difficulty}
                      </span>
                      <span className="text-slate-400 capitalize">• {q.question_type.replace('_', ' ')}</span>
                      <span className="text-slate-400">• {q.marks} Mark{q.marks !== 1 ? 's' : ''}</span>
                      {q.is_pyq && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-semibold">
                          <Award size={11} aria-hidden="true" />
                          PYQ{q.pyq_year ? ` · ${q.pyq_year}` : ''}
                        </span>
                      )}
                      {(q.tags || []).map((tag) => (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => setSelectedTag(tag.slug)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 hover:bg-indigo-100 font-medium transition-colors cursor-pointer"
                        >
                          <TagIcon size={10} aria-hidden="true" />
                          <span>{tag.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* Question Stem */}
                    <div className="text-[#0F172A] font-medium leading-relaxed line-clamp-2">
                      <MathRenderer content={q.question_text} />
                    </div>

                    {/* Options Preview */}
                    <div className="flex flex-wrap gap-2 text-xs text-slate-500 pt-1">
                      {(q.options || []).slice(0, 4).map((opt, i) => (
                        <span key={opt.id} className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded">
                          <span className="font-semibold text-slate-700">{String.fromCharCode(65 + i)}:</span>
                          <span className="truncate max-w-[150px]">{opt.option_text}</span>
                        </span>
                      ))}
                      {(q.options || []).length > 4 && (
                        <span className="text-slate-400 self-center">+{q.options!.length - 4} more</span>
                      )}
                    </div>
                  </div>

                  {/* Actions & Lifecycle Status */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    {/* Status Badge */}
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold capitalize ${
                      q.status === 'published' ? 'bg-emerald-100 text-emerald-800' :
                      q.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                      q.status === 'pending_review' ? 'bg-amber-100 text-amber-800' :
                      q.status === 'draft' ? 'bg-slate-100 text-slate-700' :
                      'bg-slate-200 text-slate-600'
                    }`}>
                      {q.status.replace('_', ' ')}
                    </span>

                    {/* Edit Specific Question */}
                    <button
                      type="button"
                      onClick={() => setEditingQuestion(q)}
                      className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                      title="Edit Question Specification"
                      aria-label="Edit Question"
                    >
                      <Pencil size={16} aria-hidden="true" />
                    </button>

                    {/* Quick Preview */}
                    <button
                      type="button"
                      onClick={() => setPreviewQuestion(q)}
                      className="p-2 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
                      title="Inspect & Preview Details"
                      aria-label="Preview Question"
                    >
                      <Eye size={16} aria-hidden="true" />
                    </button>

                    {/* Duplicate Action */}
                    <button
                      type="button"
                      onClick={() => handleDuplicate(q.id)}
                      disabled={isPending}
                      className="p-2 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors disabled:opacity-50"
                      title="Duplicate Question"
                      aria-label="Duplicate Question"
                    >
                      <Copy size={16} aria-hidden="true" />
                    </button>

                    {/* Publish / Approve Shortcut */}
                    {q.status !== 'published' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(q.id, 'published')}
                        disabled={isPending}
                        className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold transition-colors"
                        title="Publish directly to question bank"
                      >
                        <CheckCircle size={14} aria-hidden="true" />
                        <span>Publish</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewQuestion && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-black/10 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Question Audit Preview</span>
                <h3 className="font-serif text-xl font-bold text-[#0F172A]">Detailed Specification</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewQuestion(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                aria-label="Close Preview"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Stem */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 uppercase">Question Stem</div>
              <div className="text-base font-medium text-[#0F172A] p-4 rounded-xl bg-slate-50 border border-slate-200/60">
                <MathRenderer content={previewQuestion.question_text} />
              </div>
            </div>

            {/* Options with Answer Highlight */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 uppercase">Options (Answer Key Highlighted)</div>
              <div className="space-y-2">
                {(previewQuestion.options || []).map((opt, idx) => {
                  const isCorrect = previewQuestion.correct_answers?.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-xl border flex items-center justify-between text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <MathRenderer content={opt.option_text} />
                      </div>
                      {isCorrect && (
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded">
                          Correct Answer
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            {previewQuestion.explanation && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500 uppercase">Derivation & Explanation</div>
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/60 text-sm text-slate-800 space-y-2">
                  <MathRenderer content={previewQuestion.explanation.explanation} />
                  {previewQuestion.explanation.solution && (
                    <div className="pt-2 border-t border-amber-200/40 text-xs text-slate-600">
                      <MathRenderer content={previewQuestion.explanation.solution} />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="text-xs text-slate-500">
                Status: <span className="font-semibold capitalize">{previewQuestion.status}</span>
              </div>
              <div className="flex items-center gap-2">
                {previewQuestion.status !== 'published' ? (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(previewQuestion.id, 'published')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Publish to Bank
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(previewQuestion.id, 'archived')}
                    className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors"
                  >
                    Archive Question
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewQuestion(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Question Modal */}
      {editingQuestion && (
        <QuestionEditModal
          question={editingQuestion}
          subjects={subjects}
          topics={topics}
          availableTags={availableTags}
          onClose={() => setEditingQuestion(null)}
          onSaved={(updated) => {
            setQuestions((prev) =>
              prev.map((q) => (q.id === updated.id ? updated : q))
            );
          }}
        />
      )}
    </div>
  );
}
