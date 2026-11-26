'use client';

import React, { useState, useMemo } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import { PYQItem } from '../practice/PYQPracticePanel';

interface PreviousYearQuestionsSectionProps {
  pyqs: PYQItem[];
}

export function PreviousYearQuestionsSection({ pyqs }: PreviousYearQuestionsSectionProps) {
  const [selectedExamFilter, setSelectedExamFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [selectedOptionMap, setSelectedOptionMap] = useState<Record<string, string>>({});

  // Unique exams
  const examNames = useMemo(() => {
    const set = new Set(pyqs.map((q) => q.exam_name));
    return Array.from(set);
  }, [pyqs]);

  // Filtered PYQs
  const filteredPyqs = useMemo(() => {
    return pyqs.filter((q) => {
      const matchesExam =
        selectedExamFilter === 'all' || q.exam_name === selectedExamFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        q.question_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.year.toString().includes(searchQuery.trim());
      return matchesExam && matchesQuery;
    });
  }, [pyqs, selectedExamFilter, searchQuery]);

  if (!pyqs || pyqs.length === 0) return null;

  const toggleReveal = (id: string) => {
    setRevealedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectOption = (qId: string, optId: string) => {
    setSelectedOptionMap((prev) => ({ ...prev, [qId]: optId }));
    // Auto-reveal answer on selection
    setRevealedMap((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
          Official Previous Year Questions Archive
        </h3>
        <p className="font-sans text-base text-[#595E70]">
          Authentic questions directly from UPSC CSE, SSC CGL, SBI PO, and State PSC archives. Test your pace against actual examination benchmarks.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-3xl">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#A3A8B5] pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exam questions or year..."
            className="w-full pl-10 pr-4 py-2 bg-white rounded-xl text-sm font-sans text-[#171B3A] placeholder-[#858B9B] border-0 focus:outline-none focus:ring-1 focus:ring-[#171B3A] transition-none"
          />
        </div>

        {examNames.length > 1 && (
          <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedExamFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-none cursor-pointer whitespace-nowrap ${
                selectedExamFilter === 'all'
                  ? 'bg-[#171B3A] text-white font-medium'
                  : 'bg-white text-[#595E70] hover:text-[#171B3A]'
              }`}
            >
              All Papers ({pyqs.length})
            </button>
            {examNames.map((exam) => (
              <button
                key={exam}
                type="button"
                onClick={() => setSelectedExamFilter(exam)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-none cursor-pointer whitespace-nowrap ${
                  selectedExamFilter === exam
                    ? 'bg-[#171B3A] text-white font-medium'
                    : 'bg-white text-[#595E70] hover:text-[#171B3A]'
                }`}
              >
                {exam}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-6 max-w-3xl">
        {filteredPyqs.map((q, qIdx) => {
          const isRevealed = Boolean(revealedMap[q.id]);
          const selectedOptId = selectedOptionMap[q.id];

          return (
            <div
              key={q.id}
              className="bg-white rounded-2xl p-6 sm:p-7 space-y-5 transition-none"
            >
              {/* Question Meta Header */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#171B3A] text-white font-mono font-medium rounded-md">
                    {q.exam_name} {q.year}
                  </span>
                  <span className="font-mono text-[#858B9B]">Official Commission Paper</span>
                </div>
                <span className="font-mono text-[#A3A8B5]">PYQ 0{qIdx + 1}</span>
              </div>

              {/* Question Text */}
              <h4 className="font-serif text-xl sm:text-2xl text-[#171B3A] leading-relaxed">
                {q.question_text}
              </h4>

              {/* Interactive Options */}
              <div className="space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selectedOptId === opt.id;
                  const isCorrect = isRevealed && q.correct_option_id === opt.id;
                  const isWrong = isSelected && isRevealed && q.correct_option_id !== opt.id;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(q.id, opt.id)}
                      className={`w-full p-4 rounded-xl text-left transition-none cursor-pointer flex items-center justify-between gap-3 text-sm sm:text-base font-sans ${
                        isCorrect
                          ? 'bg-[#ECFDF5] text-[#065F46] font-medium'
                          : isWrong
                          ? 'bg-[#FEF2F2] text-[#991B1B]'
                          : isSelected
                          ? 'bg-[#171B3A] text-white'
                          : 'bg-[#F8F9FF] hover:bg-[#F1F2F6] text-[#171B3A]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-white text-[#171B3A] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt.option_text}</span>
                      </div>

                      {isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Reveal Explanation Trigger & Panel */}
              <div className="pt-2">
                {!isRevealed ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className="text-sm font-sans font-medium text-[#DF6951] hover:underline cursor-pointer"
                  >
                    Reveal Official Answer Key & Rationale →
                  </button>
                ) : (
                  <div className="p-5 bg-[#ECFDF5] rounded-xl space-y-2 text-sm font-sans">
                    <div className="flex items-center gap-2 font-medium text-[#065F46]">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>
                        Official Commission Key:{' '}
                        {(() => {
                          const correctOpt = q.options.find((o) => o.id === q.correct_option_id);
                          if (!correctOpt) return 'Confirmed';
                          const idx = q.options.indexOf(correctOpt);
                          return `Option ${String.fromCharCode(65 + idx)} (${correctOpt.option_text})`;
                        })()}
                      </span>
                    </div>

                    {q.explanation && (
                      <p className="text-[#065F46] leading-relaxed pt-1 whitespace-pre-line">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
