import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getLessons } from '@/lib/data';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';
import { BookOpen, ArrowRight, Layers, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Curricular Lessons — Aptixa',
  description:
    'Structured curricular modules and standardized question pools for Quantitative Aptitude and Logical Reasoning.',
};

interface LessonsPageProps {
  searchParams: Promise<{ lesson?: string }>;
}

export default async function LessonsPage({ searchParams }: LessonsPageProps) {
  const resolvedParams = await searchParams;
  if (resolvedParams.lesson) {
    redirect(`/lessons/${resolvedParams.lesson}`);
  }

  const lessons = await getLessons();
  const totalModules = lessons.reduce((acc, l) => acc + l.chapters.length, 0);
  const totalMCQs = lessons.reduce(
    (acc, l) => acc + l.chapters.reduce((cAcc, ch) => cAcc + (ch.question_count || 0), 0),
    0
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-12 lg:px-12">
        {/* Header Ledger */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181E4B] tracking-tight">
            Curricular Lessons & Modules
          </h1>

          {/* Quick Metrics */}
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-sans text-slate-500">
            <div className="flex items-center gap-2">
              <Layers size={14} className="text-[#181E4B]" aria-hidden="true" />
              <span>
                <strong className="text-[#181E4B] font-semibold">{lessons.length}</strong> Curricula Tracks
              </span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-[#DF6951]" aria-hidden="true" />
              <span>
                <strong className="text-[#181E4B] font-semibold">{totalModules}</strong> Modular Lessons
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Award size={14} className="text-[#F1A501]" aria-hidden="true" />
              <span>
                <strong className="text-[#181E4B] font-semibold">{totalMCQs.toLocaleString()}+</strong> Verified MCQs
              </span>
            </div>
          </div>
        </div>

        {/* Lesson Directory */}
        <div className="max-w-4xl mx-auto space-y-5">
          {lessons.map((lesson) => {
            const isQuant = lesson.category === 'quantitative';
            const lessonTotalMCQs = lesson.chapters.reduce(
              (acc, ch) => acc + (ch.question_count || 0),
              0
            );

            return (
              <Link
                key={lesson.id}
                href={`/lessons/${lesson.id}`}
                className="group block p-7 sm:p-9 bg-white/90 hover:bg-white rounded-2xl border border-slate-200/80 hover:border-[#181E4B]/20 shadow-[0_4px_24px_rgba(24,30,75,0.03)] hover:shadow-[0_12px_32px_rgba(24,30,75,0.07)] transition-all duration-200 cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="p-1.5 rounded-lg bg-[#F8F9FF] border border-slate-200 text-[#DF6951]">
                        <BookOpen size={16} aria-hidden="true" />
                      </span>
                      <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951]">
                        {isQuant ? 'Quantitative Aptitude Track' : 'Logical Reasoning Track'}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="font-sans text-xs text-[#5E6282]">
                        {lesson.chapters.length} Modules • {lessonTotalMCQs.toLocaleString()} MCQs
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181E4B] group-hover:text-[#DF6951] transition-colors leading-tight">
                      {lesson.title}
                    </h2>

                    <p className="font-sans text-xs sm:text-sm text-[#5E6282] max-w-2xl line-clamp-2 leading-relaxed">
                      {lesson.description}
                    </p>

                    <div className="font-sans text-xs text-slate-400">
                      Editorial: <span className="font-medium text-slate-600">{lesson.author}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#F8F9FF] group-hover:bg-[#181E4B] text-[#181E4B] group-hover:text-white font-sans text-xs font-bold uppercase tracking-wider transition-all duration-200 shrink-0 self-start sm:self-center">
                    <span>Explore Modules</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
