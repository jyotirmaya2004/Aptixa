'use client';

import React, { useState, useTransition } from 'react';
import type { Question, QuestionTag, Subject, Topic, QuestionDifficulty, QuestionType, QuestionStatus } from '@/types/question';
import type { ManualQuestionInput } from '@/lib/validators/question';
import { MathRenderer } from '@/components/ui/MathRenderer';
import { updateQuestionAction } from '@/app/admin/actions';
import { X, Plus, Trash2, CheckCircle2, AlertCircle, Tag as TagIcon } from 'lucide-react';

interface QuestionEditModalProps {
  question: Question;
  subjects: Subject[];
  topics: Topic[];
  availableTags?: QuestionTag[];
  onClose: () => void;
  onSaved: (updated: Question) => void;
}

export function QuestionEditModal({
  question,
  subjects,
  topics,
  availableTags = [],
  onClose,
  onSaved,
}: QuestionEditModalProps) {
  // Find current subject
  const currentTopic = topics.find((t) => t.id === question.topic_id);
  const initialSubjectId = currentTopic?.subject_id || subjects[0]?.id || '';

  const [subjectId, setSubjectId] = useState<string>(initialSubjectId);
  const [topicId, setTopicId] = useState<string>(question.topic_id);
  const [questionText, setQuestionText] = useState<string>(question.question_text);
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>(question.difficulty);
  const [questionType, setQuestionType] = useState<QuestionType>(question.question_type);
  const [marks, setMarks] = useState<number>(question.marks);
  const [negativeMarks, setNegativeMarks] = useState<number>(question.negative_marks);
  const [status, setStatus] = useState<QuestionStatus>(question.status);
  const [explanation, setExplanation] = useState<string>(question.explanation?.explanation || '');
  const [solution, setSolution] = useState<string>(question.explanation?.solution || '');
  const [tagsInput, setTagsInput] = useState<string>(
    (question.tags || []).map((t) => t.slug || t.name).join(', ')
  );
  const [isPyq, setIsPyq] = useState<boolean>(Boolean(question.is_pyq));
  const [pyqYear, setPyqYear] = useState<string>(
    question.pyq_year ? String(question.pyq_year) : '2023'
  );

  // Options state
  const [options, setOptions] = useState<
    Array<{ id?: string; option_text: string; is_correct: boolean; option_order: number }>
  >(
    (question.options || []).map((o, idx) => ({
      id: o.id,
      option_text: o.option_text,
      is_correct: question.correct_answers?.includes(o.id) || false,
      option_order: o.option_order || idx + 1,
    }))
  );

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredTopics = topics.filter((t) => t.subject_id === subjectId);

  const handleSubjectChange = (newSubId: string) => {
    setSubjectId(newSubId);
    const subTopics = topics.filter((t) => t.subject_id === newSubId);
    if (subTopics[0]) {
      setTopicId(subTopics[0].id);
    }
  };

  const handleOptionChange = (idx: number, text: string) => {
    setOptions((prev) => {
      const next = [...prev];
      if (next[idx]) next[idx] = { ...next[idx], option_text: text };
      return next;
    });
  };

  const handleCorrectToggle = (idx: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => {
        if (questionType === 'single_choice') {
          return { ...opt, is_correct: i === idx };
        }
        return i === idx ? { ...opt, is_correct: !opt.is_correct } : opt;
      })
    );
  };

  const handleAddOption = () => {
    setOptions((prev) => [
      ...prev,
      {
        option_text: '',
        is_correct: false,
        option_order: prev.length + 1,
      },
    ]);
  };

  const handleRemoveOption = (idx: number) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== idx).map((o, i) => ({ ...o, option_order: i + 1 })));
  };

  const handleSave = () => {
    setErrorMessage(null);

    // Basic validation
    if (!questionText.trim()) {
      setErrorMessage('Question stem cannot be empty.');
      return;
    }
    if (options.some((o) => !o.option_text.trim())) {
      setErrorMessage('All option fields must have text.');
      return;
    }
    if (!options.some((o) => o.is_correct)) {
      setErrorMessage('At least one option must be marked as correct.');
      return;
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (isPyq && !parsedTags.some((t) => t.toLowerCase() === 'pyq')) {
      parsedTags.push('PYQ');
    }

    const payload: ManualQuestionInput = {
      subject_id: subjectId,
      topic_id: topicId,
      question_text: questionText,
      question_type: questionType,
      difficulty,
      marks: Number(marks),
      negative_marks: Number(negativeMarks),
      language: question.language || 'en',
      status,
      options: options.map((o, idx) => ({
        id: o.id,
        option_text: o.option_text,
        option_order: idx + 1,
        is_correct: o.is_correct,
      })),
      explanation: explanation || 'Standard mathematical derivation.',
      solution: solution || null,
      tags: parsedTags,
      is_pyq: isPyq,
      pyq_year: isPyq && pyqYear ? parseInt(pyqYear, 10) || null : null,
      source_type: isPyq ? 'past_paper' : question.source?.source_type || 'manual',
      source_reference: question.source?.source_reference || 'Aptixa Question Bank',
    };

    startTransition(async () => {
      const result = await updateQuestionAction(question.id, payload);
      if (result.success && result.question) {
        onSaved(result.question);
        onClose();
      } else {
        setErrorMessage(result.error || 'Failed to update question.');
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-black/10 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Question Editor
              </span>
              <span className="text-xs px-2 py-0.5 rounded-md font-mono bg-slate-200 text-slate-700">
                {question.id.slice(0, 8)}
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#0F172A] mt-0.5">
              Edit Assessment Specification
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-slate-200/70 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'edit' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Editor
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'preview' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                KaTeX Preview
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close Editor"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'edit' ? (
            <>
              {/* Taxonomy & Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Subject</label>
                  <select
                    value={subjectId}
                    onChange={(e) => handleSubjectChange(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-slate-800"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Topic</label>
                  <select
                    value={topicId}
                    onChange={(e) => setTopicId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-slate-800"
                  >
                    {filteredTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Type</label>
                  <select
                    value={questionType}
                    onChange={(e) => setQuestionType(e.target.value as QuestionType)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-slate-800"
                  >
                    <option value="single_choice">Single Choice</option>
                    <option value="multiple_choice">Multiple Choice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-slate-800"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as QuestionStatus)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-slate-800"
                  >
                    <option value="draft">Draft</option>
                    <option value="pending_review">Pending Review</option>
                    <option value="approved">Approved</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Stem Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Question Stem (Supports KaTeX equations and LaTeX formulas)
                  </label>
                  <span className="text-[11px] text-slate-400">Use $...$ for inline math</span>
                </div>
                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  rows={4}
                  className="w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A] leading-relaxed"
                  placeholder="Enter question text with standard math formulas..."
                />
              </div>

              {/* Dynamic Options List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Options & Answer Key ({options.length} Choices)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition-colors"
                  >
                    <Plus size={14} aria-hidden="true" />
                    <span>Add Option</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                          opt.is_correct
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleCorrectToggle(idx)}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs transition-colors shrink-0 ${
                            opt.is_correct
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                          title={opt.is_correct ? 'Correct Answer (Click to toggle)' : 'Click to mark as Correct Answer'}
                        >
                          {letter}
                        </button>

                        <input
                          type="text"
                          value={opt.option_text}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                          className="flex-1 text-sm bg-transparent border-none focus:outline-none text-[#0F172A]"
                          placeholder={`Option ${letter} text...`}
                        />

                        {opt.is_correct && (
                          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1 shrink-0">
                            <CheckCircle2 size={13} aria-hidden="true" />
                            Correct
                          </span>
                        )}

                        {options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveOption(idx)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                            title="Remove choice"
                            aria-label="Remove option"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Scoring Specs */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/60 border border-slate-200/60">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Awarded Marks</label>
                  <input
                    type="number"
                    step="0.5"
                    value={marks}
                    onChange={(e) => setMarks(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Negative Penalty</label>
                  <input
                    type="number"
                    step="0.25"
                    value={negativeMarks}
                    onChange={(e) => setNegativeMarks(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none text-[#0F172A]"
                  />
                </div>
              </div>

              {/* Explanation & Solution */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Step-by-Step Mathematical Explanation
                </label>
                <textarea
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  rows={3}
                  className="w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
                  placeholder="Derivation of the correct answer..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Detailed Solution / Step Breakdown (Optional)
                </label>
                <textarea
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  rows={2}
                  className="w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
                  placeholder="Optional line-by-line solution..."
                />
              </div>

              {/* Tags & PYQ Classification */}
              <div className="space-y-3 p-4 rounded-2xl bg-slate-50/60 border border-slate-200/60">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Tags & Cross-Section Visibility
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="e.g. analogy, countries-and-capitals, geography, pyq"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none text-[#0F172A]"
                />
                {availableTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {availableTags.slice(0, 20).map((tag) => {
                      const currentList = tagsInput
                        .split(',')
                        .map((s) => s.trim().toLowerCase())
                        .filter(Boolean);
                      const isSelected =
                        currentList.includes(tag.slug.toLowerCase()) ||
                        currentList.includes(tag.name.toLowerCase());
                      return (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => {
                            const existing = tagsInput
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean);
                            if (isSelected) {
                              setTagsInput(
                                existing
                                  .filter(
                                    (s) =>
                                      s.toLowerCase() !== tag.slug.toLowerCase() &&
                                      s.toLowerCase() !== tag.name.toLowerCase()
                                  )
                                  .join(', ')
                              );
                            } else {
                              setTagsInput([...existing, tag.slug].join(', '));
                            }
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                            isSelected
                              ? 'bg-[#0F172A] text-white border-[#0F172A]'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <TagIcon size={10} aria-hidden="true" />
                          <span>{tag.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPyq}
                      onChange={(e) => setIsPyq(e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    <span>Previous Year Question (PYQ)</span>
                  </label>
                  {isPyq && (
                    <input
                      type="number"
                      min={1980}
                      max={2030}
                      value={pyqYear}
                      onChange={(e) => setPyqYear(e.target.value)}
                      placeholder="Year"
                      className="w-24 px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white text-[#0F172A]"
                    />
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Live Math & Spec Preview Tab */
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Rendered Stem</div>
                <div className="text-base text-[#0F172A] font-medium leading-relaxed">
                  <MathRenderer content={questionText} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Rendered Options</div>
                <div className="grid grid-cols-1 gap-2">
                  {options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-center justify-between ${
                        opt.is_correct ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <div className="text-sm text-[#0F172A]">
                          <MathRenderer content={opt.option_text} />
                        </div>
                      </div>
                      {opt.is_correct && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-md">
                          Answer Key
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {explanation && (
                <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Rendered Explanation</div>
                  <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    <MathRenderer content={explanation} />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isPending}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-all disabled:opacity-50"
          >
            {isPending ? <span>Saving Changes...</span> : <span>Save Question</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
