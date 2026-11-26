'use client';

import React, { useState } from 'react';
import {
  createLessonAction,
  toggleLessonPublishStatusAction,
  createLearningMethodAction,
  createMemoryTrickAction,
  assignQuestionToLessonAction,
} from '@/app/admin/actions';
import { BookOpen, Lightbulb, Zap, Plus, HelpCircle } from 'lucide-react';

interface LmsManagerClientProps {
  courses: Array<{ id: string; title: string; slug: string; serial_number: string; category: string }>;
  nodes: Array<{ id: string; serial_number: string; title: string; slug: string; node_type: string; path: string }>;
  lessons: Array<{ id: string; title: string; slug: string; difficulty: string; duration_minutes: number; is_published: boolean }>;
  methods: Array<{ id: string; name: string; approach_type: string; description: string | null; time_complexity_seconds: number | null }>;
  tricks: Array<{ id: string; title: string; trick_type: string; description: string; trigger_keywords: string[] }>;
  questions?: Array<{ id: string; question_text: string; difficulty: string; status: string; lesson_id: string | null; course_node_id: string | null }>;
}

export function LmsManagerClient({
  courses,
  nodes,
  lessons: initialLessons,
  methods: initialMethods,
  tricks: initialTricks,
  questions: initialQuestions = [],
}: LmsManagerClientProps) {
  const [activeTab, setActiveTab] = useState<'lessons' | 'methods' | 'tricks' | 'questions' | 'courses'>('lessons');
  const [lessons, setLessons] = useState(initialLessons);
  const [methods, setMethods] = useState(initialMethods);
  const [tricks, setTricks] = useState(initialTricks);
  const [questions, setQuestions] = useState(initialQuestions);
  const [assigningQuestionId, setAssigningQuestionId] = useState<string | null>(null);
  const [selectedLessonForAssign, setSelectedLessonForAssign] = useState<string>(initialLessons[0]?.id || '');

  // New Lesson State
  const [showNewLessonModal, setShowNewLessonModal] = useState(false);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonSlug, setLessonSlug] = useState('');
  const [lessonNodeId, setLessonNodeId] = useState(nodes[0]?.id || '');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonDifficulty, setLessonDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // New Method State
  const [showNewMethodModal, setShowNewMethodModal] = useState(false);
  const [methodName, setMethodName] = useState('');
  const [methodApproach, setMethodApproach] = useState<'standard' | 'shortcut' | 'conceptual' | 'elimination' | 'visual'>('standard');
  const [methodDesc, setMethodDesc] = useState('');
  const [methodLessonId, setMethodLessonId] = useState(lessons[0]?.id || '');

  // New Trick State
  const [showNewTrickModal, setShowNewTrickModal] = useState(false);
  const [trickTitle, setTrickTitle] = useState('');
  const [trickType, setTrickType] = useState<'mnemonic' | 'visual_analogy' | 'acronym' | 'story' | 'peg_system'>('mnemonic');
  const [trickDesc, setTrickDesc] = useState('');
  const [trickKeywords, setTrickKeywords] = useState('');
  const [trickLessonId, setTrickLessonId] = useState(lessons[0]?.id || '');

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonTitle || !lessonSlug || !lessonNodeId || isSubmitting) return;
    setIsSubmitting(true);

    const res = await createLessonAction({
      courseNodeId: lessonNodeId,
      title: lessonTitle,
      slug: lessonSlug,
      summary: lessonSummary,
      difficulty: lessonDifficulty,
    });

    if (res.success && res.lesson) {
      setLessons([res.lesson, ...lessons]);
      setShowNewLessonModal(false);
      setLessonTitle('');
      setLessonSlug('');
      setLessonSummary('');
    }
    setIsSubmitting(false);
  };

  const handleTogglePublish = async (lessonId: string, currentStatus: boolean) => {
    const nextStatus = !currentStatus;
    setLessons((prev) =>
      prev.map((l) => (l.id === lessonId ? { ...l, is_published: nextStatus } : l))
    );
    await toggleLessonPublishStatusAction(lessonId, nextStatus);
  };

  const handleCreateMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!methodName || !methodLessonId || isSubmitting) return;
    setIsSubmitting(true);

    const res = await createLearningMethodAction({
      lessonId: methodLessonId,
      name: methodName,
      approachType: methodApproach,
      description: methodDesc,
      steps: [{ step: 1, action: methodDesc }],
    });

    if (res.success && res.method) {
      setMethods([res.method, ...methods]);
      setShowNewMethodModal(false);
      setMethodName('');
      setMethodDesc('');
    }
    setIsSubmitting(false);
  };

  const handleCreateTrick = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trickTitle || !trickDesc || !trickLessonId || isSubmitting) return;
    setIsSubmitting(true);

    const keywords = trickKeywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const res = await createMemoryTrickAction({
      lessonId: trickLessonId,
      title: trickTitle,
      trickType,
      triggerKeywords: keywords,
      description: trickDesc,
    });

    if (res.success && res.trick) {
      setTricks([res.trick, ...tricks]);
      setShowNewTrickModal(false);
      setTrickTitle('');
      setTrickDesc('');
      setTrickKeywords('');
    }
    setIsSubmitting(false);
  };

  const handleAssignQuestion = async (questionId: string, lessonId: string) => {
    setIsSubmitting(true);
    const res = await assignQuestionToLessonAction(questionId, lessonId || null);
    if (res.success) {
      setQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? { ...q, lesson_id: lessonId || null } : q))
      );
      setAssigningQuestionId(null);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Curricular Content Repository
          </span>
          <h1 className="font-serif text-3xl text-[#0F172A] tracking-tight">
            Learning Management System Console
          </h1>
          <p className="font-sans text-xs text-slate-500">
            Manage course taxonomy, lessons, solving approaches, memory techniques and exam mappings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'lessons' && (
            <button
              onClick={() => setShowNewLessonModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-none"
            >
              <Plus size={14} />
              <span>Create Lesson</span>
            </button>
          )}
          {activeTab === 'methods' && (
            <button
              onClick={() => setShowNewMethodModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-none"
            >
              <Plus size={14} />
              <span>Add Method</span>
            </button>
          )}
          {activeTab === 'tricks' && (
            <button
              onClick={() => setShowNewTrickModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181E4B] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-none"
            >
              <Plus size={14} />
              <span>Add Memory Trick</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-6 text-xs font-mono text-slate-400">
        {[
          { id: 'lessons', label: `Lessons (${lessons.length})`, icon: BookOpen },
          { id: 'methods', label: `Solving Methods (${methods.length})`, icon: Zap },
          { id: 'tricks', label: `Memory Tricks (${tricks.length})`, icon: Lightbulb },
          { id: 'questions', label: `Question Linkage (${questions.length})`, icon: HelpCircle },
          { id: 'courses', label: `Master Courses (${courses.length})`, icon: BookOpen },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'lessons' | 'methods' | 'tricks' | 'questions' | 'courses')}
              className={`pb-1 uppercase tracking-wider transition-none ${
                isActive
                  ? 'text-[#0F172A] font-semibold'
                  : 'hover:text-[#1E3A8A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Lessons */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-slate-400 font-mono uppercase tracking-wider">
                  <th className="pb-3 pr-4">Title & Slug</th>
                  <th className="pb-3 pr-4">Difficulty</th>
                  <th className="pb-3 pr-4">Pacing</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-0 space-y-2">
                {lessons.map((lesson) => (
                  <tr key={lesson.id} className="hover:bg-black/[0.01]">
                    <td className="py-2.5 pr-4">
                      <div className="font-medium text-slate-900">{lesson.title}</div>
                      <div className="font-mono text-slate-400 text-[11px]">{lesson.slug}</div>
                    </td>
                    <td className="py-2.5 pr-4 capitalize text-slate-600">{lesson.difficulty}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-500">~{lesson.duration_minutes} min</td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                          lesson.is_published ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {lesson.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        onClick={() => handleTogglePublish(lesson.id, lesson.is_published)}
                        className="font-mono text-[11px] text-slate-500 hover:text-[#1E3A8A] transition-none"
                      >
                        {lesson.is_published ? 'Unpublish' : 'Publish'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Methods */}
      {activeTab === 'methods' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-slate-400 font-mono uppercase tracking-wider">
                  <th className="pb-3 pr-4">Method Name</th>
                  <th className="pb-3 pr-4">Approach</th>
                  <th className="pb-3 pr-4">Expected Speed</th>
                  <th className="pb-3 pr-4">Core Description</th>
                </tr>
              </thead>
              <tbody>
                {methods.map((method) => (
                  <tr key={method.id} className="hover:bg-black/[0.01]">
                    <td className="py-2.5 pr-4 font-medium text-slate-900">{method.name}</td>
                    <td className="py-2.5 pr-4 capitalize font-mono text-slate-500">{method.approach_type}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-600">
                      {method.time_complexity_seconds ? `~${method.time_complexity_seconds}s` : '—'}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600 max-w-md truncate">{method.description || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Tricks */}
      {activeTab === 'tricks' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-slate-400 font-mono uppercase tracking-wider">
                  <th className="pb-3 pr-4">Technique Title</th>
                  <th className="pb-3 pr-4">Cognitive Type</th>
                  <th className="pb-3 pr-4">Trigger Keywords</th>
                  <th className="pb-3 pr-4">Mnemonic / Anchor</th>
                </tr>
              </thead>
              <tbody>
                {tricks.map((trick) => (
                  <tr key={trick.id} className="hover:bg-black/[0.01]">
                    <td className="py-2.5 pr-4 font-medium text-slate-900">{trick.title}</td>
                    <td className="py-2.5 pr-4 capitalize font-mono text-slate-500">
                      {trick.trick_type.replace('_', ' ')}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-500 font-mono text-[11px]">
                      {trick.trigger_keywords ? trick.trigger_keywords.join(', ') : '—'}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600 max-w-md truncate">{trick.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Question Linkage */}
      {activeTab === 'questions' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-slate-400 font-mono uppercase tracking-wider">
                  <th className="pb-3 pr-4">Question Prompt</th>
                  <th className="pb-3 pr-4">Difficulty</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Linked Concept Lesson</th>
                  <th className="pb-3 text-right">Mapping Action</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => {
                  const linkedLesson = lessons.find((l) => l.id === q.lesson_id);
                  const isAssigning = assigningQuestionId === q.id;

                  return (
                    <tr key={q.id} className="hover:bg-black/[0.01]">
                      <td className="py-2.5 pr-4 font-medium text-slate-900 max-w-md truncate">
                        {q.question_text}
                      </td>
                      <td className="py-2.5 pr-4 capitalize font-mono text-slate-500">
                        {q.difficulty}
                      </td>
                      <td className="py-2.5 pr-4 capitalize font-mono text-slate-500">
                        {q.status}
                      </td>
                      <td className="py-2.5 pr-4 font-sans text-slate-700">
                        {isAssigning ? (
                          <select
                            value={selectedLessonForAssign}
                            onChange={(e) => setSelectedLessonForAssign(e.target.value)}
                            className="p-1 border border-slate-200 rounded text-xs text-slate-800"
                          >
                            <option value="">— Unassign —</option>
                            {lessons.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.title}
                              </option>
                            ))}
                          </select>
                        ) : linkedLesson ? (
                          <span className="text-[#1E3A8A] font-medium">
                            {linkedLesson.title}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">Unassigned</span>
                        )}
                      </td>
                      <td className="py-2.5 text-right font-mono text-xs">
                        {isAssigning ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleAssignQuestion(q.id, selectedLessonForAssign)}
                              disabled={isSubmitting}
                              className="text-emerald-700 hover:text-emerald-900 font-semibold"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setAssigningQuestionId(null)}
                              className="text-slate-400 hover:text-slate-600"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setAssigningQuestionId(q.id);
                              setSelectedLessonForAssign(q.lesson_id || lessons[0]?.id || '');
                            }}
                            className="text-[#1E3A8A] hover:underline"
                          >
                            {q.lesson_id ? 'Change' : 'Assign'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Master Courses */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-slate-400 font-mono uppercase tracking-wider">
                  <th className="pb-3 pr-4">Serial</th>
                  <th className="pb-3 pr-4">Course Branch</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Slug</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 pr-4 font-mono text-slate-400">{c.serial_number}</td>
                    <td className="py-2.5 pr-4 font-medium text-slate-900">{c.title}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{c.category}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-400">{c.slug}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Create Lesson */}
      {showNewLessonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white p-6 space-y-4 rounded-xl shadow-xl">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Content Studio</span>
              <h3 className="font-serif text-2xl text-[#0F172A]">Create New Concept Lesson</h3>
            </div>

            <form onSubmit={handleCreateLesson} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Attached Syllabus Node</label>
                <select
                  value={lessonNodeId}
                  onChange={(e) => setLessonNodeId(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.serial_number} — {n.title} ({n.node_type})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Lesson Title</label>
                <input
                  type="text"
                  required
                  value={lessonTitle}
                  onChange={(e) => {
                    setLessonTitle(e.target.value);
                    setLessonSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                  }}
                  placeholder="e.g. Venn Diagrams & Syllogistic Deduction"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">URL Slug</label>
                <input
                  type="text"
                  required
                  value={lessonSlug}
                  onChange={(e) => setLessonSlug(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-lg font-mono text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Summary Description</label>
                <textarea
                  rows={3}
                  value={lessonSummary}
                  onChange={(e) => setLessonSummary(e.target.value)}
                  placeholder="Concise overview of what this lesson teaches..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Difficulty Level</label>
                <select
                  value={lessonDifficulty}
                  onChange={(e) => setLessonDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 capitalize"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewLessonModal(false)}
                  className="px-3 py-1.5 text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-1.5 bg-[#181E4B] text-white rounded-lg font-semibold hover:bg-[#1E3A8A]"
                >
                  {isSubmitting ? 'Creating...' : 'Create Lesson'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Method */}
      {showNewMethodModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white p-6 space-y-4 rounded-xl shadow-xl">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Method Engineering</span>
              <h3 className="font-serif text-2xl text-[#0F172A]">Add Alternative Solving Method</h3>
            </div>

            <form onSubmit={handleCreateMethod} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Attached Lesson</label>
                <select
                  value={methodLessonId}
                  onChange={(e) => setMethodLessonId(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                >
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Method Name</label>
                <input
                  type="text"
                  required
                  value={methodName}
                  onChange={(e) => setMethodName(e.target.value)}
                  placeholder="e.g. Speed Ratio Inversion Technique"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Approach Type</label>
                <select
                  value={methodApproach}
                  onChange={(e) => setMethodApproach(e.target.value as 'standard' | 'shortcut' | 'conceptual' | 'elimination' | 'visual')}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 capitalize"
                >
                  <option value="standard">Standard Formal</option>
                  <option value="shortcut">Exam Shortcut</option>
                  <option value="elimination">Option Elimination</option>
                  <option value="conceptual">First-Principles Conceptual</option>
                  <option value="visual">Visual Diagrammatic</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Step-by-Step Procedure</label>
                <textarea
                  rows={3}
                  required
                  value={methodDesc}
                  onChange={(e) => setMethodDesc(e.target.value)}
                  placeholder="Outline the steps to apply this technique..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewMethodModal(false)}
                  className="px-3 py-1.5 text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-1.5 bg-[#181E4B] text-white rounded-lg font-semibold hover:bg-[#1E3A8A]"
                >
                  {isSubmitting ? 'Saving...' : 'Save Method'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Memory Trick */}
      {showNewTrickModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white p-6 space-y-4 rounded-xl shadow-xl">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Cognitive Retention</span>
              <h3 className="font-serif text-2xl text-[#0F172A]">Add Memory Technique / Mnemonic</h3>
            </div>

            <form onSubmit={handleCreateTrick} className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Attached Lesson</label>
                <select
                  value={trickLessonId}
                  onChange={(e) => setTrickLessonId(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                >
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Trick / Mnemonic Title</label>
                <input
                  type="text"
                  required
                  value={trickTitle}
                  onChange={(e) => setTrickTitle(e.target.value)}
                  placeholder="e.g. King-Queen-Soldier Priority Rule"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Trick Type</label>
                <select
                  value={trickType}
                  onChange={(e) => setTrickType(e.target.value as 'mnemonic' | 'visual_analogy' | 'acronym' | 'story' | 'peg_system')}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 capitalize"
                >
                  <option value="mnemonic">Mnemonic</option>
                  <option value="acronym">Acronym</option>
                  <option value="visual_analogy">Visual Analogy</option>
                  <option value="peg_system">Peg System</option>
                  <option value="story">Associative Story</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Trigger Keywords (comma separated)</label>
                <input
                  type="text"
                  value={trickKeywords}
                  onChange={(e) => setTrickKeywords(e.target.value)}
                  placeholder="syllogism, negative, either or"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium">Mnemonic Formula / Description</label>
                <textarea
                  rows={3}
                  required
                  value={trickDesc}
                  onChange={(e) => setTrickDesc(e.target.value)}
                  placeholder="Explain the mental trigger and how to remember it..."
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewTrickModal(false)}
                  className="px-3 py-1.5 text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-1.5 bg-[#181E4B] text-white rounded-lg font-semibold hover:bg-[#1E3A8A]"
                >
                  {isSubmitting ? 'Saving...' : 'Save Trick'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
