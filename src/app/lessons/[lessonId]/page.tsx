import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLessons, getLessonById } from '@/lib/data';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface LessonDetailPageProps {
  params: Promise<{ lessonId: string }>;
}

export async function generateStaticParams() {
  const lessons = await getLessons();
  return lessons.map((l) => ({ lessonId: l.id }));
}

export async function generateMetadata({
  params,
}: LessonDetailPageProps): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = await getLessonById(lessonId);

  if (!lesson) {
    return { title: 'Curricular Lesson Not Found — Aptixa' };
  }

  return {
    title: `${lesson.title} | Curricular Lessons — Aptixa`,
    description: `Complete syllabus breakdown, module objectives, and verified question pool for ${lesson.title}.`,
  };
}

export default async function LessonDetailPage({ params }: LessonDetailPageProps) {
  const { lessonId } = await params;
  const lesson = await getLessonById(lessonId);

  if (!lesson) {
    notFound();
  }

  const sortedChapters = [...lesson.chapters].sort(
    (a, b) => a.chapter_number - b.chapter_number
  );

  const totalMCQs = sortedChapters.reduce((acc, ch) => acc + (ch.question_count || 0), 0);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8F9FF]">
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-12 lg:px-12">
        {/* Navigation & Header */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="flex items-center justify-between">
            <Link
              href="/lessons"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#DF6951] transition-colors group"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
              <span>All Lessons</span>
            </Link>
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951]">
              {lesson.author}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#DF6951]" aria-hidden="true" />
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#DF6951]">
                Modular Syllabus
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181E4B] tracking-tight">
              {lesson.title}
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#5E6282] max-w-3xl leading-relaxed">
              {lesson.description}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-sans text-slate-500 border-t border-slate-200/60">
            <div className="flex items-center gap-2">
              <Layers size={14} className="text-[#181E4B]" aria-hidden="true" />
              <span>
                <strong className="text-[#181E4B] font-semibold">{sortedChapters.length}</strong> Modules
              </span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-[#DF6951]" aria-hidden="true" />
              <span>
                <strong className="text-[#181E4B] font-semibold">{totalMCQs.toLocaleString()}</strong> Available MCQs
              </span>
            </div>
          </div>
        </div>

        {/* Modules List */}
        <div className="max-w-4xl mx-auto space-y-3">
          {sortedChapters.map((ch) => {
            const cleanTitle = ch.title.replace(/^\d+\.\s*/, '');

            return (
              <div
                key={ch.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-white/90 hover:bg-white rounded-2xl border border-slate-200/80 hover:border-[#181E4B]/20 shadow-[0_2px_12px_rgba(24,30,75,0.02)] hover:shadow-[0_8px_24px_rgba(24,30,75,0.06)] transition-all duration-200"
              >
                {/* Module Details */}
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-[0.6875rem] font-bold uppercase tracking-wider text-[#DF6951]">
                      Module {ch.chapter_number}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-sans text-xs font-semibold text-slate-500">
                      {ch.question_count} MCQs
                    </span>
                  </div>

                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#181E4B] group-hover:text-[#DF6951] transition-colors leading-snug">
                    {cleanTitle}
                  </h2>

                  <p className="font-sans text-xs sm:text-sm text-[#5E6282] leading-relaxed line-clamp-2 max-w-2xl">
                    {ch.description}
                  </p>
                </div>

                {/* Practice Button */}
                <div className="flex items-center shrink-0 pt-2 sm:pt-0">
                  <Link
                    href={`/quiz/${ch.slug || ch.file || ch.id.replace(/^ch-/, '')}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#DF6951] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-sm cursor-pointer"
                  >
                    <span>Practice Module</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
