import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Course Directory — Aptixa Learning Platform',
  description:
    'Minimal, typography-focused competitive examination learning platform across Reasoning, Quantitative Aptitude, Mathematics, General Studies, Odisha GK, English, Computer Awareness, and Exam Tracks.',
};

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="w-full min-h-screen bg-[var(--bg-page-alt)]">{children}</div>;
}
