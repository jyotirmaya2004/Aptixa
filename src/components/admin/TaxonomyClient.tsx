'use client';

import React, { useState } from 'react';
import type { Subject, Topic } from '@/types/question';
import { Layers, ChevronRight, FolderTree, BookOpen } from 'lucide-react';

interface TaxonomyClientProps {
  subjects: Subject[];
  topics: Topic[];
}

export function TaxonomyClient({ subjects, topics }: TaxonomyClientProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');

  const activeSubject = subjects.find((s) => s.id === selectedSubjectId);
  const subjectTopics = topics.filter((t) => t.subject_id === selectedSubjectId);

  // Group root topics and their subtopics
  const rootTopics = subjectTopics.filter((t) => !t.parent_topic_id);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <FolderTree size={14} aria-hidden="true" />
          <span>Curricular Taxonomy</span>
        </div>
        <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0F172A] mt-1">
          Subjects & Topics Architecture
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Relational domain hierarchy governing question classification and adaptive test delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Subject Directory Column */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2">
            Assessment Domains ({subjects.length})
          </div>
          <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-2 space-y-1">
            {subjects.map((sub) => {
              const isSelected = sub.id === selectedSubjectId;
              const count = topics.filter((t) => t.subject_id === sub.id).length;

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold transition-all text-left ${
                    isSelected
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen size={16} className={isSelected ? 'text-amber-400' : 'text-slate-400'} aria-hidden="true" />
                    <span>{sub.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topics & Subtopics Hierarchy Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2">
            {activeSubject?.name || 'Curriculum'} Hierarchy
          </div>

          <div className="bg-white rounded-2xl border border-black/[0.06] shadow-xs p-6 space-y-6">
            {activeSubject && (
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                  {activeSubject.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {activeSubject.description || 'Core syllabus domain for standardized testing.'}
                </p>
              </div>
            )}

            {rootTopics.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-400">
                No topics configured under this domain yet.
              </div>
            ) : (
              <div className="space-y-4">
                {rootTopics.map((root) => {
                  const subtopics = subjectTopics.filter((t) => t.parent_topic_id === root.id);

                  return (
                    <div
                      key={root.id}
                      className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Layers size={16} className="text-slate-500" aria-hidden="true" />
                          <h4 className="font-semibold text-sm text-[#0F172A]">{root.name}</h4>
                        </div>
                        <span className="text-xs text-slate-400">
                          {subtopics.length} subtopic{subtopics.length !== 1 ? 's' : ''}
                        </span>
                      </div>

                      {root.description && (
                        <p className="text-xs text-slate-500">{root.description}</p>
                      )}

                      {subtopics.length > 0 && (
                        <div className="pl-6 pt-2 border-l-2 border-slate-200 space-y-2">
                          {subtopics.map((sub) => (
                            <div
                              key={sub.id}
                              className="flex items-center gap-2 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200/60"
                            >
                              <ChevronRight size={14} className="text-slate-400 shrink-0" aria-hidden="true" />
                              <span className="font-medium">{sub.name}</span>
                              {sub.description && (
                                <span className="text-slate-400 italic">• {sub.description}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
