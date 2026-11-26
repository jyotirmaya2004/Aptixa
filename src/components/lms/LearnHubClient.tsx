'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  ChevronRight,
  Folder,
} from 'lucide-react';
import { CURRICULAR_SUITES, sanitizeTitle } from '@/lib/lms/exam-taxonomy';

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
    <div className="space-y-10 py-2">
      {/* Search Input - Clean, Borderless, Lineless */}
      <div className="relative max-w-xl pb-1">
        <Search className="absolute left-0 top-2.5 w-4 h-4 text-[#A3A8B5] pointer-events-none" aria-hidden="true" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search disciplines and folders..."
          className="w-full pl-7 pr-4 py-2 text-base font-sans bg-transparent text-[#171B3A] placeholder-[#858B9B] border-0 focus:outline-none transition-none"
        />
      </div>

      {/* Curricular Suites & Disciplines — Pure Folder Navigation, Zero Boxes, Zero Horizontal Lines */}
      <div className="space-y-10">
        {CURRICULAR_SUITES.map((suite) => {
          const suiteBranches = filteredBranches.filter((b) =>
            suite.branchSlugs.includes(b.slug)
          );

          if (suiteBranches.length === 0) return null;

          return (
            <section key={suite.id} className="space-y-4">
              <div className="space-y-1 pb-1">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#171B3A] font-normal tracking-tight">
                  {suite.title}
                </h2>
              </div>

              {/* Folder Directory Listing — Clicking ANY Folder opens its subfolder page */}
              <div className="space-y-2 pt-1">
                {suiteBranches.map((branch) => {
                  const cleanTitle = sanitizeTitle(branch.title);

                  return (
                    <Link
                      key={branch.id}
                      href={`/learn/${branch.path}`}
                      className="group flex items-center justify-between py-2.5 px-0 transition-none select-none"
                    >
                      <div className="flex items-center gap-3.5 truncate">
                        <Folder className="w-5 h-5 text-[#858B9B] group-hover:text-[#DF6951] shrink-0 transition-colors" aria-hidden="true" />
                        <div className="truncate">
                          <h3 className="font-serif text-xl sm:text-2xl text-[#171B3A] group-hover:text-[#DF6951] font-medium leading-snug transition-colors truncate">
                            {cleanTitle}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-sans text-[#858B9B] group-hover:text-[#DF6951] shrink-0 transition-colors ml-4">
                        <ChevronRight className="w-4 h-4 text-[#858B9B] group-hover:text-[#DF6951] group-hover:translate-x-1 transition-all" aria-hidden="true" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filteredBranches.length === 0 && (
          <div className="py-12 text-center text-[#858B9B] font-sans">
            No disciplines matching &quot;{searchQuery}&quot; found.
          </div>
        )}
      </div>
    </div>
  );
}
