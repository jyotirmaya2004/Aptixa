'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowUpRight } from 'lucide-react';

export interface WeakTopicItem {
  id: string;
  title: string;
  path: string;
  accuracy: number;
  attemptsCount: number;
  discipline: string;
}

interface WeakTopicRadarProps {
  weakTopics: WeakTopicItem[];
}

export function WeakTopicRadar({ weakTopics }: WeakTopicRadarProps) {
  if (weakTopics.length === 0) {
    return (
      <div className="p-8 border border-[#E5E7EB] bg-white text-center space-y-2">
        <span className="font-mono text-xs uppercase tracking-widest text-[#059669]">
          Optimal Preparedness
        </span>
        <p className="font-serif text-lg text-[#171B3A]">
          No Critical Concept Deficits Detected
        </p>
        <p className="font-sans text-xs text-[#858B9B] max-w-md mx-auto">
          Your practice responses across completed modules meet standardized passing benchmarks. Continue regular spaced revision.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-[#E5E7EB] bg-white p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <h3 className="font-serif text-xl text-[#171B3A] font-medium">
            Priority Knowledge Gaps
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 border border-[#FDE68A]">
          Action Required
        </span>
      </div>

      <p className="font-sans text-xs text-[#858B9B] leading-relaxed">
        These chapters exhibit lower retention or accuracy below standard competitive thresholds. Targeted reinforcement is advised.
      </p>

      <div className="divide-y divide-[#F1F3F9]">
        {weakTopics.map((topic) => (
          <div
            key={topic.id}
            className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] text-[#A3A8B5] uppercase tracking-wider">
                {topic.discipline}
              </span>
              <h4 className="font-serif text-base text-[#171B3A]">
                {topic.title}
              </h4>
            </div>

            <div className="flex items-center gap-6 self-start sm:self-auto">
              <div className="text-right">
                <span className="font-mono text-xs font-semibold text-[#DC2626]">
                  {topic.accuracy}% Accuracy
                </span>
                <span className="font-mono text-[10px] text-[#A3A8B5] block">
                  {topic.attemptsCount} Questions Solved
                </span>
              </div>

              <Link
                href={`/learn/${topic.path}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[#DF6951] hover:underline"
              >
                <span>Revise</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
