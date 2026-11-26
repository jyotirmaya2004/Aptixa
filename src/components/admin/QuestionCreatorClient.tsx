'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Subject, Topic, QuestionTag, QuestionType, QuestionDifficulty, QuestionStatus } from '@/types/question';
import { MathRenderer } from '@/components/ui/MathRenderer';
import { createQuestionAction } from '@/app/admin/actions';
import {
  ArrowLeft,
  Plus,
  Trash2,
  CheckCircle2,
  Eye,
  AlertCircle,
  FileCheck,
  Save,
  Tag as TagIcon,
} from 'lucide-react';

interface QuestionCreatorClientProps {
  subjects: Subject[];
  topics: Topic[];
  availableTags?: QuestionTag[];
}

export function QuestionCreatorClient({
  subjects,
  topics,
  availableTags = [],
}: QuestionCreatorClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Form State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [questionType, setQuestionType] = useState<QuestionType>('single_choice');
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('medium');
  const [marks, setMarks] = useState<number>(1.0);
  const [negativeMarks, setNegativeMarks] = useState<number>(0.25);
  const [language, setLanguage] = useState<string>('en');
  const [questionText, setQuestionText] = useState<string>('');
  const [passageContext, setPassageContext] = useState<string>('');
  const [explanation, setExplanation] = useState<string>('');
  const [solution, setSolution] = useState<string>('');
  const [tagsInput, setTagsInput] = useState<string>('core-aptitude');
  const [isPyq, setIsPyq] = useState<boolean>(false);
  const [pyqYear, setPyqYear] = useState<string>('2023');
  const [sourceReference, setSourceReference] = useState<string>('');
  const [livePreview, setLivePreview] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Dynamic Options
  const [options, setOptions] = useState<Array<{ id: string; text: string; isCorrect: boolean }>>([
    { id: '1', text: '', isCorrect: true },
    { id: '2', text: '', isCorrect: false },
    { id: '3', text: '', isCorrect: false },
    { id: '4', text: '', isCorrect: false },
  ]);

  // Filter topics based on selected subject
  const availableTopics = topics.filter((t) => t.subject_id === selectedSubjectId);
  const activeTopicId = selectedTopicId || availableTopics[0]?.id || '';

  const handleAddOption = () => {
    setOptions((prev) => [
      ...prev,
      { id: String(Date.now()), text: '', isCorrect: false },
    ]);
  };

  const handleRemoveOption = (id: string) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((o) => o.id !== id));
  };

  const handleOptionTextChange = (id: string, text: string) => {
    setOptions((prev) =>
      prev.map((o) => (o.id === id ? { ...o, text } : o))
    );
  };

  const handleToggleCorrect = (id: string) => {
    if (questionType === 'single_choice' || questionType === 'true_false') {
      // Radio behavior: exactly one correct
      setOptions((prev) =>
        prev.map((o) => ({ ...o, isCorrect: o.id === id }))
      );
    } else {
      // Multiple choice: checkbox toggle
      setOptions((prev) =>
        prev.map((o) => (o.id === id ? { ...o, isCorrect: !o.isCorrect } : o))
      );
    }
  };

  const handleSubmit = (targetStatus: QuestionStatus) => {
    setFormError(null);

    if (!selectedSubjectId || !activeTopicId) {
      setFormError('Please select a valid subject and topic.');
      return;
    }
    if (questionText.trim().length < 5) {
      setFormError('Question text must be at least 5 characters long.');
      return;
    }
    if (options.some((o) => o.text.trim().length === 0)) {
      setFormError('All options must contain valid text.');
      return;
    }
    if (!options.some((o) => o.isCorrect)) {
      setFormError('At least one correct answer must be marked.');
      return;
    }
    if (explanation.trim().length < 5) {
      setFormError('Please provide an explanation (min 5 characters).');
      return;
    }

    const parsedTags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
    if (isPyq && !parsedTags.some((t) => t.toLowerCase() === 'pyq')) {
      parsedTags.push('PYQ');
    }

    const payload = {
      subject_id: selectedSubjectId,
      topic_id: activeTopicId,
      question_text: questionText.trim(),
      question_type: questionType,
      difficulty,
      marks: Number(marks),
      negative_marks: Number(negativeMarks),
      language,
      status: targetStatus,
      passage_context: questionType === 'passage' ? passageContext : null,
      options: options.map((o, idx) => ({
        option_text: o.text.trim(),
        option_order: idx + 1,
        is_correct: o.isCorrect,
      })),
      explanation: explanation.trim(),
      solution: solution.trim() || null,
      tags: parsedTags,
      is_pyq: isPyq,
      pyq_year: isPyq && pyqYear ? parseInt(pyqYear, 10) || null : null,
      source_type: (isPyq ? 'past_paper' : 'manual') as 'past_paper' | 'manual',
      source_reference: sourceReference.trim() || null,
    };

    startTransition(async () => {
      const res = await createQuestionAction(payload);
      if (res.success) {
        router.push('/admin/questions');
      } else {
        setFormError(res.error || 'Failed to create question.');
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back button and title */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/questions"
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#0F172A] transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Question Bank</span>
        </Link>

        <button
          type="button"
          onClick={() => setLivePreview(!livePreview)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Eye size={14} aria-hidden="true" />
          <span>{livePreview ? 'Edit Mode' : 'Live Math Preview'}</span>
        </button>
      </div>

      <div>
        <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Manual Question Creator
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Compose multi-format questions with KaTeX formulas, dynamic options, and answer key specification.
        </p>
      </div>

      {formError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
          <AlertCircle size={18} className="shrink-0 text-rose-600" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-6 sm:p-8 space-y-6">
        {/* Curricular Alignment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Subject
            </label>
            <select
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                const subTopics = topics.filter((t) => t.subject_id === e.target.value);
                setSelectedTopicId(subTopics[0]?.id || '');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10"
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
              value={activeTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10"
            >
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Configuration Row: Format, Difficulty, Marks, Language */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Format
            </label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as QuestionType)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            >
              <option value="single_choice">Single Choice</option>
              <option value="multiple_choice">Multiple Choice</option>
              <option value="true_false">True / False</option>
              <option value="assertion_reason">Assertion & Reason</option>
              <option value="passage">Passage Based</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Marks
            </label>
            <input
              type="number"
              step="0.25"
              min="0.25"
              value={marks}
              onChange={(e) => setMarks(parseFloat(e.target.value) || 1.0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Negative Marks
            </label>
            <input
              type="number"
              step="0.25"
              min="0"
              value={negativeMarks}
              onChange={(e) => setNegativeMarks(parseFloat(e.target.value) || 0.0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-[#0F172A]"
            />
          </div>
        </div>

        {/* Passage Context (if type is passage) */}
        {questionType === 'passage' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Passage Context
            </label>
            <textarea
              rows={4}
              placeholder="Enter reading comprehension passage or common scenario stem..."
              value={passageContext}
              onChange={(e) => setPassageContext(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
            />
          </div>
        )}

        {/* Question Stem Textarea */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Question Stem (LaTeX & Math Supported)
          </label>
          {livePreview ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 min-h-[100px] text-base text-[#0F172A]">
              <MathRenderer content={questionText || 'Type question text above to preview...'} />
            </div>
          ) : (
            <textarea
              rows={4}
              placeholder="e.g. A train traveling at 72 km/h crosses a pole in 15 seconds. What is the length of the train?"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
            />
          )}
        </div>

        {/* Dynamic Options Section */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Options & Answer Key ({options.filter((o) => o.isCorrect).length} Correct Marked)
            </label>
            <button
              type="button"
              onClick={handleAddOption}
              className="flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-amber-700 transition-colors"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add Option</span>
            </button>
          </div>

          <div className="space-y-3">
            {options.map((opt, idx) => (
              <div
                key={opt.id}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  opt.isCorrect
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                {/* Radio or Checkbox toggle */}
                <button
                  type="button"
                  onClick={() => handleToggleCorrect(opt.id)}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                    opt.isCorrect
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                  title={opt.isCorrect ? 'Marked as correct' : 'Click to mark as correct'}
                >
                  {String.fromCharCode(65 + idx)}
                </button>

                {/* Option Text Input */}
                <div className="flex-1">
                  {livePreview ? (
                    <div className="text-sm text-[#0F172A] px-2 py-1">
                      <MathRenderer content={opt.text || `Option ${String.fromCharCode(65 + idx)} text`} />
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder={`Enter text for option ${String.fromCharCode(65 + idx)}...`}
                      value={opt.text}
                      onChange={(e) => handleOptionTextChange(opt.id, e.target.value)}
                      className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 focus:outline-none text-[#0F172A]"
                    />
                  )}
                </div>

                {/* Delete button (if options > 2) */}
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(opt.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                    aria-label="Remove option"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Explanation & Derivation */}
        <div className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Explanation & Solution Derivation
            </label>
            <textarea
              rows={3}
              placeholder="Detailed explanation of the correct answer derivation..."
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Step-by-Step Derivation Breakdown (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Step 1: Formula... Step 2: Intermediate result..."
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Source Reference (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Aptixa Quantitative Lessons — Module 24"
              value={sourceReference}
              onChange={(e) => setSourceReference(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none text-[#0F172A]"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Tags & Cross-Topic Visibility (Comma separated or click chips)
            </label>
            <input
              type="text"
              placeholder="e.g. analogy, countries-and-capitals, geography, pyq"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none text-[#0F172A]"
            />

            {availableTags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {availableTags.slice(0, 24).map((tag) => {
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
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <TagIcon size={10} aria-hidden="true" />
                      <span>{tag.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPyq}
                  onChange={(e) => setIsPyq(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Mark as Previous Year Question (PYQ)</span>
              </label>

              {isPyq && (
                <input
                  type="number"
                  min={1980}
                  max={2030}
                  value={pyqYear}
                  onChange={(e) => setPyqYear(e.target.value)}
                  placeholder="Exam Year"
                  className="w-28 px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-[#0F172A]"
                />
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
          <Link
            href="/admin/questions"
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={isPending}
              onClick={() => handleSubmit('draft')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              <Save size={16} aria-hidden="true" />
              <span>Save as Draft</span>
            </button>

            <button
              type="button"
              disabled={isPending}
              onClick={() => handleSubmit('pending_review')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50"
            >
              <FileCheck size={16} aria-hidden="true" />
              <span>Submit for Review</span>
            </button>

            <button
              type="button"
              disabled={isPending}
              onClick={() => handleSubmit('published')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] shadow-sm transition-colors disabled:opacity-50"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Publish Question</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
