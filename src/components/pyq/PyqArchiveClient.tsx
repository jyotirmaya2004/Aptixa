'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Award,
  Check,
  Eye,
  Play,
  Search,
  Tag as TagIcon,
  XCircle,
} from 'lucide-react';
import type { ExtendedPYQItem } from '@/lib/lms/service';
import type { QuestionTag } from '@/types/question';
import { cn } from '@/lib/utils';

interface PyqArchiveClientProps {
  initialPyqs: ExtendedPYQItem[];
  allTags: QuestionTag[];
  initialTag?: string;
  initialExam?: string;
  initialYear?: string;
}

export function PyqArchiveClient({
  initialPyqs,
  initialTag = 'all',
  initialExam = 'all',
  initialYear = 'all',
}: PyqArchiveClientProps) {
  const router = useRouter();
  const [selectedTag, setSelectedTag] = useState<string>(initialTag);
  const [selectedExam, setSelectedExam] = useState<string>(initialExam);
  const [selectedYear, setSelectedYear] = useState<string>(initialYear);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // Extract tags present in the PYQ pool (excluding the universal 'pyq' tag)
  const pyqTags = useMemo(() => {
    const map = new Map<string, { id: string; name: string; slug: string; count: number }>();
    for (const q of initialPyqs) {
      for (const t of q.tags || []) {
        if (t.slug === 'pyq') continue;
        const existing = map.get(t.slug);
        if (existing) existing.count += 1;
        else map.set(t.slug, { id: t.id, name: t.name, slug: t.slug, count: 1 });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [initialPyqs]);

  const exams = useMemo(() => {
    const set = new Set<string>();
    for (const q of initialPyqs) {
      if (q.exam_name) set.add(q.exam_name);
    }
    return Array.from(set).sort();
  }, [initialPyqs]);

  const years = useMemo(() => {
    const set = new Set<number>();
    for (const q of initialPyqs) {
      if (q.year) set.add(q.year);
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [initialPyqs]);

  const filteredPyqs = useMemo(() => {
    return initialPyqs.filter((q) => {
      if (selectedTag !== 'all') {
        const hasTag = (q.tags || []).some((t) => t.slug === selectedTag);
        if (!hasTag) return false;
      }
      if (selectedExam !== 'all' && q.exam_name !== selectedExam) {
        return false;
      }
      if (selectedYear !== 'all' && String(q.year) !== selectedYear) {
        return false;
      }
      if (searchQuery.trim()) {
        const needle = searchQuery.toLowerCase();
        const matchText = q.question_text.toLowerCase().includes(needle);
        const matchTag = (q.tags || []).some((t) => t.name.toLowerCase().includes(needle));
        const matchExam = q.exam_name.toLowerCase().includes(needle);
        if (!matchText && !matchTag && !matchExam) return false;
      }
      return true;
    });
  }, [initialPyqs, selectedTag, selectedExam, selectedYear, searchQuery]);

  const handleLaunchTimedPyqTest = () => {
    const params = new URLSearchParams();
    params.set('pyq', 'true');
    params.set('count', String(Math.min(Math.max(filteredPyqs.length, 5), 30)));
    if (selectedTag !== 'all') {
      params.set('tags', selectedTag);
    }
    router.push(`/quiz/pyq?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#DF6951] block">
            Commission Archives
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal tracking-tight">
            Previous Year Questions
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#5E6282] leading-relaxed">
            Authentic examination questions indexed by topic, format, and cross-disciplinary tags.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLaunchTimedPyqTest}
          disabled={filteredPyqs.length === 0}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#171B3A] hover:bg-[#DF6951] text-white text-xs font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40 shrink-0 self-start md:self-auto"
        >
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Start Timed PYQ Set ({filteredPyqs.length})</span>
        </button>
      </div>

      {/* Filter Console */}
      <div className="bg-white rounded-2xl p-5 border border-black/[0.05] shadow-[0_12px_36px_rgba(24,30,75,0.03)] space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858B9B]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PYQs by keyword, exam, or tag..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F9FF] border border-black/[0.06] text-sm text-[#171B3A] focus:outline-none focus:ring-2 focus:ring-[#171B3A]/15"
            />
          </div>

          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            aria-label="Filter by Exam"
            className="px-3.5 py-2.5 rounded-xl bg-[#F8F9FF] border border-black/[0.06] text-sm text-[#171B3A] focus:outline-none cursor-pointer"
          >
            <option value="all">All Examinations</option>
            {exams.map((exam) => (
              <option key={exam} value={exam}>
                {exam}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Filter by Year"
            className="px-3.5 py-2.5 rounded-xl bg-[#F8F9FF] border border-black/[0.06] text-sm text-[#171B3A] focus:outline-none cursor-pointer"
          >
            <option value="all">All Years</option>
            {years.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {/* Tag Pills */}
        {pyqTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#858B9B] mr-1">
              <TagIcon className="w-3 h-3" aria-hidden="true" />
              Tags:
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className={cn(
                'px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-pointer',
                selectedTag === 'all'
                  ? 'bg-[#171B3A] text-white font-semibold'
                  : 'bg-[#F0F2F6] text-[#474D5E] hover:bg-[#E2E5EC]'
              )}
            >
              All ({initialPyqs.length})
            </button>
            {pyqTags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => setSelectedTag(tag.slug)}
                className={cn(
                  'px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-pointer',
                  selectedTag === tag.slug
                    ? 'bg-[#DF6951] text-white font-semibold'
                    : 'bg-[#F0F2F6] text-[#474D5E] hover:bg-[#E2E5EC]'
                )}
              >
                {tag.name} ({tag.count})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PYQ List */}
      {filteredPyqs.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-black/[0.05] space-y-2">
          <p className="font-serif text-2xl text-[#171B3A]">No matching PYQs found</p>
          <p className="font-sans text-sm text-[#858B9B]">
            Adjust the tag, examination, or year filter to view archived commission papers.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPyqs.map((q, idx) => {
            const isRevealed = Boolean(revealedIds[q.id]);
            const userSelected = selectedAnswers[q.id];

            return (
              <article
                key={q.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.05] shadow-[0_6px_28px_rgba(24,30,75,0.03)] space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase px-2.5 py-1 bg-[#171B3A] text-white rounded-md font-medium">
                      <Award className="w-3.5 h-3.5 text-[#DF6951]" aria-hidden="true" />
                      <span>{q.exam_name} · {q.year}</span>
                    </span>
                    {(q.tags || [])
                      .filter((t) => t.slug !== 'pyq')
                      .map((tag) => (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => setSelectedTag(tag.slug)}
                          className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EEF1F8] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-colors cursor-pointer"
                        >
                          {tag.name}
                        </button>
                      ))}
                  </div>
                  <span className="font-mono text-xs text-[#858B9B]">
                    PYQ #{idx + 1}
                  </span>
                </div>

                <h2 className="font-serif text-xl sm:text-2xl text-[#171B3A] leading-relaxed whitespace-pre-line">
                  {q.question_text}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = userSelected === opt.id;
                    const isCorrect = q.correct_option_id === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                        }
                        className={cn(
                          'w-full text-left py-3 px-4 font-sans text-sm rounded-xl transition-all cursor-pointer flex items-center justify-between',
                          isRevealed
                            ? isCorrect
                              ? 'bg-[#10B981] text-white'
                              : isSelected
                              ? 'bg-[#EF4444] text-white'
                              : 'bg-[#F8F9FF] text-[#858B9B] opacity-70'
                            : isSelected
                            ? 'bg-[#171B3A] text-white'
                            : 'bg-[#F8F9FF] text-[#171B3A] hover:bg-[#EEF1F8]'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs opacity-75">
                            ({String.fromCharCode(65 + oIdx)})
                          </span>
                          <span>{opt.option_text}</span>
                        </div>
                        {isRevealed && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                        {isRevealed && !isCorrect && isSelected && (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-1">
                  {!isRevealed ? (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [q.id]: true }))
                      }
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-[#DF6951] hover:text-[#171B3A] transition-colors cursor-pointer underline underline-offset-4"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Reveal Official Key & Solution</span>
                    </button>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#F8F9FF] space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#10B981] font-semibold block">
                        Official Commission Key & Explanation
                      </span>
                      <p className="font-sans text-sm text-[#474D5E] leading-relaxed">
                        {q.explanation || 'Verified against official commission key.'}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
