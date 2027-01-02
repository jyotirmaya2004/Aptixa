import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { Compass, Home, BookOpen, SlidersHorizontal } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col min-h-[calc(100vh-80px)]">
      <main className="flex-1 mx-auto max-w-2xl w-full px-6 py-16 sm:py-24 text-center flex flex-col items-center justify-center">
        {/* Ambient Halo & Compass Icon */}
        <div className="relative mb-6">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#E8EEFF] text-[#1E3A8A]">
            <Compass size={36} className="stroke-[2.2]" aria-hidden="true" />
          </div>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] mb-4">
          Page Not Found
        </h1>

        <p className="font-sans text-sm sm:text-base text-[#475569] max-w-lg mx-auto mb-8 leading-relaxed">
          We couldn&apos;t find the quiz, practice set, or lesson you&apos;re looking for.
        </p>

        {/* Primary Action Button */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10 w-full max-w-md">
          <Link
            href="/"
            className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[12px] bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Home size={14} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/lessons"
            className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[12px] bg-white hover:bg-[#E8EEFF] hover:text-[#1E3A8A] text-[#0F172A] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>Browse Lessons</span>
          </Link>
        </div>

        {/* Quick Route Shortcuts */}
        <div className="w-full max-w-md rounded-[20px] bg-white p-4">
          <div className="grid grid-cols-2 gap-2 text-left">
            <Link
              href="/placement/all"
              className="flex items-center gap-2 p-2 rounded-[10px] hover:bg-[#F8F9FF] transition-colors"
            >
              <SlidersHorizontal size={14} className="text-[#DF6951] shrink-0" />
              <span className="font-sans text-xs font-semibold text-[#0F172A]">
                Practice Hub
              </span>
            </Link>

            <Link
              href="/placement"
              className="flex items-center gap-2 p-2 rounded-[10px] hover:bg-[#F8F9FF] transition-colors"
            >
              <Compass size={14} className="text-[#1E3A8A] shrink-0" />
              <span className="font-sans text-xs font-semibold text-[#0F172A]">
                Placement Prep
              </span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
