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
      <div className="p-8 rounded-2xl bg-white text-center space-y-2">
        <p className="font-serif text-lg text-[#0F172A]">
          No Weak Topics Found
        </p>
        <p className="font-sans text-xs text-[#475569] max-w-md mx-auto">
          You&apos;re doing well across all completed topics. Keep up your regular reviews!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <h3 className="font-serif text-xl text-[#0F172A] font-medium">
            Topics to Review
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#D97706] bg-[#FEF3C7] px-2 py-0.5 rounded-md">
          Needs Focus
        </span>
      </div>

      <p className="font-sans text-xs text-[#475569] leading-relaxed">
        Your accuracy is a bit lower on these topics. A quick review will help boost your score.
      </p>

      <div className="space-y-1">
        {weakTopics.map((topic) => (
          <div
            key={topic.id}
            className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] text-[#5F6475] uppercase tracking-wider">
                {topic.discipline}
              </span>
              <h4 className="font-serif text-base text-[#0F172A]">
                {topic.title}
              </h4>
            </div>

            <div className="flex items-center gap-6 self-start sm:self-auto">
              <div className="text-right">
                <span className="font-mono text-xs font-semibold text-[#BA1A1A]">
                  {topic.accuracy}% Accuracy
                </span>
                <span className="font-mono text-[10px] text-[#5F6475] block">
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
