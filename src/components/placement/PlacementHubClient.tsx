'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpenCheck, Building2, Play, Search, Sparkles } from 'lucide-react';
import type { PlacementCompanySummary } from '@/lib/placement/service';

interface PlacementHubClientProps {
  companies: PlacementCompanySummary[];
  totalQuestions: number;
}

export function PlacementHubClient({
  companies,
  totalQuestions,
}: PlacementHubClientProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const activeCompanies = useMemo(
    () =>
      companies
        .filter((c) => c.questionCount > 0)
        .sort((a, b) => b.questionCount - a.questionCount || a.name.localeCompare(b.name)),
    [companies]
  );

  const allCategories = useMemo(() => {
    const set = new Set<string>();
    for (const c of activeCompanies) {
      for (const cat of c.categories) set.add(cat);
    }
    return ['All', ...Array.from(set).sort()];
  }, [activeCompanies]);

  const filteredCompanies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeCompanies.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.categories.some((cat) => cat.toLowerCase().includes(q));
      const matchesCat =
        selectedCategory === 'All' || c.categories.includes(selectedCategory);
      return matchesQuery && matchesCat;
    });
  }, [activeCompanies, query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#858B9B] block">
            Campus Placement Assessments
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#181E4B] leading-tight">
            Placement Practice &amp; Quizzes
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#5E6282] leading-relaxed">
            Practice {totalQuestions.toLocaleString()} company-specific aptitude, reasoning, and technical MCQs across {activeCompanies.length} hiring tracks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/placement/all"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#181E4B]/40 text-[#181E4B] font-sans text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <BookOpenCheck size={14} aria-hidden="true" />
            <span>Practice All</span>
          </Link>
          <Link
            href="/quiz/placement"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Mixed Timed Quiz</span>
          </Link>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B9B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company (e.g., TCS, Accenture, AMCAT)..."
            aria-label="Search placement companies"
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200/80 text-sm text-[#181E4B] placeholder:text-[#A3A8B5] focus:outline-none focus:border-[#181E4B] transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {allCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={
                  active
                    ? 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181E4B] text-white transition-colors'
                    : 'px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-[#5E6282] border border-slate-200/80 hover:border-[#181E4B]/40 hover:text-[#181E4B] transition-colors'
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Company Grid */}
      {filteredCompanies.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 p-12 text-center space-y-2">
          <p className="font-serif text-xl text-[#181E4B]">No matching placement tracks</p>
          <p className="font-sans text-sm text-[#858B9B]">
            Try clearing your search query or selecting All categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div
              key={company.slug}
              className="group rounded-3xl bg-white border border-slate-200/70 p-6 flex flex-col justify-between gap-6 hover:border-[#181E4B]/30 hover:shadow-sm transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-[#F8F9FF] flex items-center justify-center text-[#181E4B]">
                    <Building2 size={18} aria-hidden="true" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F8F9FF] text-xs font-mono font-semibold text-[#1E3A8A]">
                    {company.questionCount} MCQs
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-xl text-[#181E4B]">
                    {company.name}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {company.categories.slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 rounded-md bg-[#F8F9FF] text-[11px] font-sans text-[#5E6282]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Link
                  href={`/placement/${company.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F8F9FF] hover:bg-slate-100 text-[#181E4B] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <BookOpenCheck size={14} aria-hidden="true" />
                  <span>Practice</span>
                </Link>

                <Link
                  href={`/quiz/placement-${company.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Play size={13} aria-hidden="true" />
                  <span>Quiz</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
