'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { sanitizeTitle } from '@/lib/lms/exam-taxonomy';
import { resolveSubjectVectorKey } from '@/lib/landing/assets';
import { VectorArtwork } from '@/components/landing/VectorArtwork';

interface BranchItem {
  id: string;
  serialNumber: string;
  title: string;
  slug: string;
  path: string;
  description: string;
  category: string;
}

interface LearnHubClientProps {
  branches: BranchItem[];
}

export function LearnHubClient({ branches }: LearnHubClientProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter branches by search query
  const filteredBranches = useMemo(() => {
    if (!searchQuery.trim()) return branches;
    const q = searchQuery.toLowerCase();
    return branches.filter((branch) => {
      return (
        branch.title.toLowerCase().includes(q) ||
        branch.slug.toLowerCase().includes(q) ||
        branch.description.toLowerCase().includes(q) ||
        branch.category.toLowerCase().includes(q)
      );
    });
  }, [branches, searchQuery]);

  return (
    <div className="space-y-10 py-4 sm:py-6">
      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h1 className="text-[clamp(1.85rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0F172A]">
          Explore the learning world.
        </h1>

        <div className="relative w-full md:w-72 shrink-0">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#858B9B] pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subjects..."
            aria-label="Search subjects"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-sm font-sans text-[#0F172A] placeholder-[#858B9B] border border-slate-200/80 focus:outline-none focus:border-[#1E3A8A] transition-colors"
          />
        </div>
      </div>

      {/* 3-Column Open Subject Grid matching ExploreSubjectsSection */}
      {filteredBranches.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 items-start">
          {filteredBranches.map((branch, idx) => {
            const cleanTitle = sanitizeTitle(branch.title);
            const vectorKey = resolveSubjectVectorKey(branch.slug, idx);

            return (
              <Link
                key={branch.id}
                href={`/learn/${branch.path}`}
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-2xl"
              >
                <div className="aspect-[4/3] w-full transition-transform duration-300 group-hover:-translate-y-1.5">
                  <VectorArtwork
                    name={vectorKey}
                    label={`${cleanTitle} educational illustration`}
                  />
                </div>

                <div className="pt-3 flex items-center justify-between gap-2">
                  <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                    {cleanTitle}
                  </h2>
                  <ArrowRight
                    className="w-4 h-4 text-[#DF6951] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="py-12 text-center text-[#858B9B] font-sans">
          No subjects matching &quot;{searchQuery}&quot; found.
        </div>
      )}
    </div>
  );
}
