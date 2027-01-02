import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLessons, getLessonById } from '@/lib/data';
import { loadTaxonomy } from '@/lib/courses/taxonomy';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BookOpen, Layers, Presentation } from 'lucide-react';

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
    return { title: 'Lesson Not Found — Aptixa' };
  }

  return {
    title: `${lesson.title} | Lessons — Aptixa`,
    description: `Complete chapter list and practice questions for ${lesson.title}.`,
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

  const branchPrefix =
    lesson.category === 'quantitative' ? '02_Quantitative_Aptitude' : '01_Reasoning_Ability';
  const taxNodes = loadTaxonomy().flat_nodes.filter(
    (n) => n.node_type !== 'unit' && n.path?.startsWith(branchPrefix)
  );
  const normalize = (s: string) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  const resolveLearnHref = (chapterTitle: string, chapterSlug?: string): string => {
    const clean = normalize(chapterTitle.replace(/^\d+\.\s*/, ''));
    const slugNorm = chapterSlug ? normalize(chapterSlug) : '';
    const exact =
      taxNodes.find((n) => normalize(n.title) === clean) ||
      (slugNorm ? taxNodes.find((n) => normalize(n.title) === slugNorm) : undefined) ||
      taxNodes.find((n) => clean && normalize(n.title).includes(clean)) ||
      taxNodes.find((n) => clean && clean.includes(normalize(n.title)) && n.depth >= 2);
    return exact ? `/learn/${exact.path}/session` : `/learn/${branchPrefix}`;
  };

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
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
              {lesson.title}
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#475569] max-w-3xl leading-relaxed">
              {lesson.description}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-sans text-[#475569]">
            <div className="flex items-center gap-2">
              <Layers size={14} className="text-[#1E3A8A]" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A] font-semibold">{sortedChapters.length}</strong> Chapters
              </span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-[#DF6951]" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A] font-semibold">{totalMCQs.toLocaleString()}</strong> Practice Questions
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
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-white rounded-2xl transition-colors duration-200"
              >
                {/* Module Details */}
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-[0.6875rem] font-bold uppercase tracking-wider text-[#DF6951]">
                      Chapter {ch.chapter_number}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-sans text-xs font-semibold text-[#475569]">
                      {ch.question_count} Questions
                    </span>
                  </div>

                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#DF6951] transition-colors leading-snug">
                    {cleanTitle}
                  </h2>

                  <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2 max-w-2xl">
                    {ch.description}
                  </p>
                </div>

                {/* Learn Slides & Practice Actions */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-2 sm:pt-0">
                  <Link
                    href={resolveLearnHref(ch.title, ch.slug)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
                  >
                    <Presentation size={13} aria-hidden="true" />
                    <span>Learn Slides</span>
                  </Link>
                  <Link
                    href={`/quiz/${ch.slug || ch.file || ch.id.replace(/^ch-/, '')}?count=all`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8EEFF] hover:bg-[#DF6951] text-[#0F172A] hover:text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
                  >
                    <span>Practice</span>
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
