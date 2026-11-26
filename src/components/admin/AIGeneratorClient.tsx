'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import type { Subject, Topic, QuestionDifficulty, QuestionType } from '@/types/question';
import type { ManualQuestionInput } from '@/lib/validators/question';
import { generateAIQuestionsAction } from '@/app/admin/actions';
import { MathRenderer } from '@/components/ui/MathRenderer';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';

interface AIGeneratorClientProps {
  subjects: Subject[];
  topics: Topic[];
}

export function AIGeneratorClient({ subjects, topics }: AIGeneratorClientProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [subtopic, setSubtopic] = useState<string>('');
  const [count, setCount] = useState<number>(3);
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('medium');
  const [questionType, setQuestionType] = useState<QuestionType>('single_choice');
  const [customInstructions, setCustomInstructions] = useState<string>('');
  const [studyMaterial, setStudyMaterial] = useState<string>('');

  const [generatedQuestions, setGeneratedQuestions] = useState<ManualQuestionInput[]>([]);
  const [approvedIndices, setApprovedIndices] = useState<Set<number>>(new Set());
  const [rejectedIndices, setRejectedIndices] = useState<Set<number>>(new Set());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const availableTopics = topics.filter((t) => t.subject_id === selectedSubjectId);
  const activeTopic = topics.find((t) => t.id === (selectedTopicId || availableTopics[0]?.id));
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId);

  const handleGenerate = () => {
    if (!activeSubject || !activeTopic) {
      setErrorMessage('Please select a subject and topic.');
      return;
    }

    setErrorMessage(null);
    setApprovedIndices(new Set());
    setRejectedIndices(new Set());

    startTransition(async () => {
      const res = await generateAIQuestionsAction({
        subject_id: activeSubject.id,
        subject_name: activeSubject.name,
        topic_id: activeTopic.id,
        topic_name: activeTopic.name,
        subtopic: subtopic.trim() || undefined,
        count,
        difficulty,
        question_type: questionType,
        language: 'en',
        marks: 1.0,
        negative_marks: 0.25,
        custom_instructions: customInstructions.trim() || undefined,
        study_material: studyMaterial.trim() || undefined,
      });

      if (res.success && res.result) {
        setGeneratedQuestions(res.result.questions);
      } else {
        setErrorMessage(res.error || 'Failed to generate questions with AI.');
      }
    });
  };

  const handleApprove = (index: number) => {
    setApprovedIndices((prev) => new Set(prev).add(index));
  };

  const handleReject = (index: number) => {
    setRejectedIndices((prev) => new Set(prev).add(index));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
          <Sparkles size={14} aria-hidden="true" />
          <span>Intelligent Item Generation</span>
        </div>
        <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A] mt-1">
          AI Question Generator
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Generate syllabus-aligned multiple choice questions from topics, custom instructions, or study material.
        </p>
      </div>

      {/* Safety Notice Banner */}
      <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 flex items-start gap-3">
        <ShieldAlert size={18} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <span className="font-bold">Editorial Quality Assurance:</span> AI-generated items are staged strictly as{' '}
          <code className="bg-amber-100/80 px-1 py-0.5 rounded font-mono font-bold">pending_review</code> drafts. No AI question is ever automatically published to students without explicit editorial signoff.
        </div>
      </div>

      {/* Generator Configuration Card */}
      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Subject
            </label>
            <select
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                const sub = topics.filter((t) => t.subject_id === e.target.value);
                setSelectedTopicId(sub[0]?.id || '');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Topic
            </label>
            <select
              value={selectedTopicId || availableTopics[0]?.id || ''}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none"
            >
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Format
            </label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as QuestionType)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            >
              <option value="single_choice">Single Choice</option>
              <option value="multiple_choice">Multiple Choice</option>
              <option value="true_false">True / False</option>
              <option value="assertion_reason">Assertion & Reason</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Subtopic (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Pipe & Cistern, Conditional Probability"
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Question Count: {count}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value, 10))}
              className="w-full accent-[#0F172A] cursor-pointer mt-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Custom Instructions or Focus Concepts
          </label>
          <input
            type="text"
            placeholder="e.g. Include real-world commercial scenarios, focus on shortcut speed formulas"
            value={customInstructions}
            onChange={(e) => setCustomInstructions(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 text-[#0F172A]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Study Material / Reading Notes (Optional PDF or Text Extract)
          </label>
          <textarea
            rows={3}
            placeholder="Paste syllabus excerpt, lecture notes, lesson notes, or case context..."
            value={studyMaterial}
            onChange={(e) => setStudyMaterial(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none text-[#0F172A]"
          />
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
            {errorMessage}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isPending}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-all disabled:opacity-50"
          >
            {isPending ? (
              <>
                <RefreshCw size={16} className="animate-spin text-amber-400" aria-hidden="true" />
                <span>Synthesizing Questions with AI...</span>
              </>
            ) : (
              <>
                <Sparkles size={16} className="text-amber-400" aria-hidden="true" />
                <span>Generate {count} MCQs with AI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Results Review Queue */}
      {generatedQuestions.length > 0 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
              Staged AI Drafts ({generatedQuestions.length})
            </h3>
            <Link
              href="/admin/reviews"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A]"
            >
              <span>Go to Master Review Queue</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            {generatedQuestions.map((q, idx) => {
              const isApproved = approvedIndices.has(idx);
              const isRejected = rejectedIndices.has(idx);

              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl border p-6 shadow-xs space-y-4 transition-all ${
                    isApproved
                      ? 'border-emerald-300 bg-emerald-50/20'
                      : isRejected
                      ? 'border-rose-200 bg-rose-50/20 opacity-60'
                      : 'border-black/[0.06]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-700">ITEM #{idx + 1}</span>
                      <span className="capitalize text-amber-800 bg-amber-50 px-2 py-0.5 rounded font-semibold">
                        {q.difficulty}
                      </span>
                      <span className="text-slate-500">• Status: Pending Review</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isApproved && !isRejected && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(idx)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                          >
                            <CheckCircle2 size={14} aria-hidden="true" />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReject(idx)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors"
                          >
                            <XCircle size={14} aria-hidden="true" />
                            <span>Reject</span>
                          </button>
                        </>
                      )}
                      {isApproved && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                          <CheckCircle2 size={12} aria-hidden="true" />
                          <span>Approved</span>
                        </span>
                      )}
                      {isRejected && (
                        <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                          <XCircle size={12} aria-hidden="true" />
                          <span>Rejected</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stem */}
                  <div className="text-base font-medium text-[#0F172A] leading-relaxed">
                    <MathRenderer content={q.question_text} />
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {q.options.map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className={`p-3 rounded-xl border text-sm flex items-center gap-2.5 ${
                          opt.is_correct
                            ? 'bg-emerald-50 border-emerald-300 font-semibold text-emerald-950'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                          opt.is_correct ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <MathRenderer content={opt.option_text} />
                      </div>
                    ))}
                  </div>

                  {/* Explanation */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700 space-y-1">
                    <span className="font-semibold text-slate-500 uppercase tracking-wider block">
                      Derivation
                    </span>
                    <MathRenderer content={q.explanation} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
