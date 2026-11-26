'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { Question, Subject, Topic } from '@/types/question';
import { MathRenderer } from '@/components/ui/MathRenderer';
import { QuestionEditModal } from '@/components/admin/QuestionEditModal';
import {
  Plus,
  UploadCloud,
  Sparkles,
  Download,
  Search,
  Pencil,
  Eye,
  ArrowRight,
  X,
  FileSpreadsheet,
  Cpu,
  PenTool,
} from 'lucide-react';

interface AdminDashboardClientProps {
  initialQuestions: Question[];
  totalCount: number;
  subjects: Subject[];
  topics: Topic[];
  aiModelName: string;
}

export function AdminDashboardClient({
  initialQuestions,
  totalCount,
  subjects,
  topics,
  aiModelName,
}: AdminDashboardClientProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewQuestion, setPreviewQuestion] = useState<Question | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const publishedCount = questions.filter((q) => q.status === 'published').length;
  const inReviewCount = questions.filter((q) => q.status === 'pending_review').length;

  const filteredQuestions = questions.filter((q) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const topic = topics.find((t) => t.id === q.topic_id);
    return (
      q.question_text.toLowerCase().includes(query) ||
      (topic && topic.name.toLowerCase().includes(query))
    );
  });

  const displayedQuestions = searchQuery.trim()
    ? filteredQuestions.slice(0, 10)
    : filteredQuestions.slice(0, 6);

  const handleQuestionUpdated = (updated: Question) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === updated.id ? updated : q))
    );
    setEditingQuestion(null);
  };

  const modelShortName = aiModelName.includes('/')
    ? aiModelName.split('/').pop()?.replace(/-reasoning.*/, '') || aiModelName
    : aiModelName;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Executive Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-black/[0.04]">
        <div className="space-y-1">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF6951]">
            Administration
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#181E4B]">
            Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Curriculum repository and question ingestion pipeline.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/questions/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#181E4B]/90 transition-all shadow-xs"
          >
            <Plus size={14} aria-hidden="true" />
            <span>New Question</span>
          </Link>
          <Link
            href="/admin/imports"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:border-black/20 hover:bg-slate-50 transition-all shadow-xs"
          >
            <FileSpreadsheet size={14} aria-hidden="true" />
            <span>Upload Dataset</span>
          </Link>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-black/[0.04] shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Total Questions
          </div>
          <div className="mt-2 text-3xl font-serif font-bold text-[#181E4B]">
            {totalCount.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Verified In Bank</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/[0.04] shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Published
          </div>
          <div className="mt-2 text-3xl font-serif font-bold text-emerald-700">
            {publishedCount.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Live In Assessments</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/[0.04] shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Review Queue
          </div>
          <div className="mt-2 text-3xl font-serif font-bold text-[#D97706]">
            {inReviewCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Pending Approval</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-black/[0.04] shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Curricula
          </div>
          <div className="mt-2 text-3xl font-serif font-bold text-[#181E4B]">
            {subjects.length} <span className="text-lg text-slate-400 font-sans font-normal">/ {topics.length}</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Subjects & Topics</div>
        </div>
      </div>

      {/* 3 Core Ingestion Pathways */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#181E4B]">
            Question Ingestion
          </h2>
          <span className="text-xs text-slate-400 font-medium">3 Channels</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pathway 1: Manual */}
          <div className="p-6 rounded-2xl bg-white border border-black/[0.04] shadow-xs flex flex-col justify-between hover:border-black/15 transition-all">
            <div className="space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#181E4B]/5 text-[#181E4B] flex items-center justify-center">
                <PenTool size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#181E4B]">
                  Manual Entry
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Single questions with KaTeX formulas, dynamic choices, and solutions.
                </p>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-slate-100">
              <Link
                href="/admin/questions/new"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#181E4B]/90 transition-colors"
              >
                <span>Create Question</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Pathway 2: Bulk Import */}
          <div className="p-6 rounded-2xl bg-white border border-black/[0.04] shadow-xs flex flex-col justify-between hover:border-black/15 transition-all">
            <div className="space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#1E3A8A] flex items-center justify-center">
                <UploadCloud size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#181E4B]">
                  Bulk Spreadsheet
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Multi-sheet XLSX, CSV, or JSON ingestion with staging validation.
                </p>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-2">
              <a
                href="/api/templates/mcq-import"
                download="Aptixa_MCQ_Import_Template.xlsx"
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                title="Download Official 4-Sheet Excel Template"
              >
                <Download size={13} aria-hidden="true" />
                <span>Template</span>
              </a>
              <Link
                href="/admin/imports"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#181E4B]/90 transition-colors"
              >
                <span>Upload</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Pathway 3: AI Studio */}
          <div className="p-6 rounded-2xl bg-white border border-black/[0.04] shadow-xs flex flex-col justify-between hover:border-black/15 transition-all">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center">
                  <Sparkles size={20} aria-hidden="true" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-[#D97706] border border-amber-200/60">
                  <Cpu size={11} aria-hidden="true" />
                  <span className="truncate max-w-[110px]">{modelShortName}</span>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#181E4B]">
                  AI Studio
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Generate syllabus-aligned MCQs directly into review drafts.
                </p>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-slate-100">
              <Link
                href="/admin/ai-generator"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#181E4B]/90 transition-colors"
              >
                <span>Launch Studio</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Questions Ledger */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#181E4B]">
              Recent Questions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct access to edit any question in the bank.
            </p>
          </div>

          <Link
            href="/admin/questions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181E4B] hover:text-[#DF6951] transition-colors self-start sm:self-auto"
          >
            <span>Full Repository ({totalCount.toLocaleString()})</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {/* Clean Search Input */}
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search questions by text or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#181E4B]/10 text-[#0D1C2E] placeholder:text-slate-400 transition-all shadow-2xs"
          />
        </div>

        {/* Ledger List */}
        <div className="bg-white rounded-2xl border border-black/[0.04] shadow-xs divide-y divide-slate-100 overflow-hidden">
          {displayedQuestions.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-xs">
              No questions found matching your search.
            </div>
          ) : (
            displayedQuestions.map((q) => {
              const topic = topics.find((t) => t.id === q.topic_id);
              return (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1.5 flex-1 min-w-0 pr-0 sm:pr-4">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      {topic && (
                        <span className="font-semibold text-[#181E4B] bg-slate-100 px-2.5 py-0.5 rounded-md">
                          {topic.name}
                        </span>
                      )}
                      <span
                        className={`font-semibold px-2 py-0.5 rounded-md uppercase text-[10px] ${
                          q.difficulty === 'easy'
                            ? 'bg-emerald-50 text-emerald-700'
                            : q.difficulty === 'medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {q.difficulty}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-mono text-[10px]">
                        +{q.marks} / -{q.negative_marks}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm font-medium text-[#0D1C2E] line-clamp-2 leading-relaxed">
                      <MathRenderer content={q.question_text} />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                        q.status === 'published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : q.status === 'approved'
                          ? 'bg-blue-50 text-blue-700'
                          : q.status === 'pending_review'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {q.status.replace('_', ' ')}
                    </span>

                    {/* Edit button */}
                    <button
                      type="button"
                      onClick={() => setEditingQuestion(q)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#181E4B]/5 text-[#181E4B] hover:bg-[#181E4B]/10 text-xs font-semibold transition-colors"
                      title="Edit this question"
                    >
                      <Pencil size={12} aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    {/* Preview button */}
                    <button
                      type="button"
                      onClick={() => setPreviewQuestion(q)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#181E4B] hover:bg-slate-100 transition-colors"
                      title="Preview details"
                      aria-label="Preview details"
                    >
                      <Eye size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingQuestion && (
        <QuestionEditModal
          question={editingQuestion}
          subjects={subjects}
          topics={topics}
          onClose={() => setEditingQuestion(null)}
          onSaved={handleQuestionUpdated}
        />
      )}

      {/* Preview Modal */}
      {previewQuestion && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-black/10 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <h3 className="font-serif text-lg font-bold text-[#181E4B]">Question Preview</h3>
              <button
                type="button"
                onClick={() => setPreviewQuestion(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                aria-label="Close"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.16em]">
                Question Stem
              </div>
              <div className="text-sm font-medium text-[#0D1C2E] p-4 rounded-xl bg-slate-50 border border-slate-200/60 leading-relaxed">
                <MathRenderer content={previewQuestion.question_text} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.16em]">
                Options
              </div>
              <div className="space-y-1.5">
                {(previewQuestion.options || []).map((opt) => {
                  const isCorrect = previewQuestion.correct_answers?.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-xl text-xs flex items-center justify-between border ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="flex-1 pr-2">
                        <MathRenderer content={opt.option_text} />
                      </div>
                      {isCorrect && (
                        <span className="text-[10px] font-bold text-emerald-700 shrink-0 uppercase tracking-wider">
                          Correct
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {previewQuestion.explanation && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.16em]">
                  Explanation
                </div>
                <div className="text-xs text-slate-700 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 leading-relaxed">
                  <MathRenderer content={previewQuestion.explanation.explanation} />
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const q = previewQuestion;
                  setPreviewQuestion(null);
                  setEditingQuestion(q);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#181E4B]/90 transition-colors"
              >
                <Pencil size={12} aria-hidden="true" />
                <span>Edit Question</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewQuestion(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
