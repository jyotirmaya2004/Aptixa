'use client';

import React from 'react';
import Link from 'next/link';
import { BarChart3, ChevronRight } from 'lucide-react';

export interface BranchMasteryData {
  slug: string;
  title: string;
  serialNumber: string;
  totalTopics: number;
  completedTopics: number;
  masteryPercentage: number;
}

interface BranchHeatmapProps {
  branches: BranchMasteryData[];
}

export function BranchHeatmap({ branches }: BranchHeatmapProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A8B5] block">
            Curricular Mastery Ledger
          </span>
          <h2 className="font-serif text-2xl text-[#171B3A] font-normal tracking-tight">
            Discipline Breakdown
          </h2>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#858B9B]">
          <BarChart3 className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
          <span>{branches.length} Curricular Branches</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map((b) => {
          const isHigh = b.masteryPercentage >= 75;
          const isMed = b.masteryPercentage >= 40 && b.masteryPercentage < 75;

          return (
            <Link
              key={b.slug}
              href={`/learn/${b.slug}`}
              className="group block p-5 border border-[#E5E7EB] bg-white hover:border-[#171B3A] transition-none space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="font-mono text-[10px] text-[#A3A8B5] block">
                    Branch {b.serialNumber}
                  </span>
                  <h3 className="font-serif text-lg text-[#171B3A] group-hover:text-[#DF6951] transition-none">
                    {b.title}
                  </h3>
                </div>
                <div className="text-right">
                  <span
                    className={`font-mono text-sm font-semibold ${
                      isHigh
                        ? 'text-[#059669]'
                        : isMed
                        ? 'text-[#D97706]'
                        : 'text-[#858B9B]'
                    }`}
                  >
                    {b.masteryPercentage}%
                  </span>
                  <span className="font-mono text-[10px] text-[#A3A8B5] block">
                    {b.completedTopics}/{b.totalTopics} Topics
                  </span>
                </div>
              </div>

              {/* Minimalist Progress Meter */}
              <div className="w-full bg-[#F1F3F9] h-1.5 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isHigh
                      ? 'bg-[#059669]'
                      : isMed
                      ? 'bg-[#D97706]'
                      : 'bg-[#1E3A8A]'
                  }`}
                  style={{ width: `${Math.max(b.masteryPercentage, 2)}%` }}
                />
              </div>

              <div className="flex items-center justify-between pt-1 text-xs text-[#858B9B]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A8B5]">
                  Detailed Breakdown
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#A3A8B5] group-hover:text-[#DF6951] group-hover:translate-x-0.5 transition-none" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
