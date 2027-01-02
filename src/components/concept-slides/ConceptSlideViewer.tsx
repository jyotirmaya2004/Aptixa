"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Topic, ValidatedSlide } from "@/lib/concept-slides/schema";
import { preloadSlideComponent, renderRegisteredSlide } from "./registry";

interface ConceptSlideViewerProps {
  topic: Topic;
  slides: ValidatedSlide[];
  backHref?: string;
  onExit?: () => void;
  onStartQuestions?: () => void;
  onStartTasks?: () => void;
  questionsHref?: string;
}

export default function ConceptSlideViewer({
  topic,
  slides,
  backHref = "/learn",
  onExit,
  onStartQuestions,
  onStartTasks,
  questionsHref,
}: ConceptSlideViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;
  const currentSlide = slides[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : prev));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    const nextSlide = slides[currentIndex + 1];
    if (nextSlide) {
      preloadSlideComponent(nextSlide.visual_type);
    }
  }, [currentIndex, slides]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const firstTouch = event.touches[0];
    touchStartX.current = firstTouch ? firstTouch.clientX : null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const lastTouch = event.changedTouches[0];
    if (!lastTouch) return;
    const delta = lastTouch.clientX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -48) {
      goNext();
    } else if (delta > 48) {
      goPrev();
    }
  };

  if (!currentSlide) {
    return (
      <main className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 text-black">
        <p className="font-serif text-3xl font-normal">No slides published yet.</p>
        <Link
          href={backHref}
          className="mt-6 font-sans text-xs tracking-[0.2em] uppercase opacity-50 transition-opacity hover:opacity-100"
        >
          Return to Learn
        </Link>
      </main>
    );
  }

  const progressText = `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <main
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white px-8 py-8 text-black sm:px-16 sm:py-12"
    >
      <header className="flex w-full items-center justify-between">
        <span className="font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40">
          {topic.title}
        </span>

        {onExit ? (
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit presentation"
            className="p-2 opacity-40 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <Link
            href={backHref}
            aria-label="Exit presentation"
            className="p-2 opacity-40 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </header>

      <section
        aria-live="polite"
        className="mx-auto flex w-full max-w-6xl flex-1 items-start pt-8 pb-10 sm:pt-14"
      >
        {renderRegisteredSlide(currentSlide)}
      </section>

      <footer className="flex w-full items-center justify-between">
        <span className="font-sans text-xs tracking-[0.22em] opacity-40">
          {progressText}
        </span>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous slide"
            className="p-2 opacity-50 transition-opacity hover:opacity-100 disabled:opacity-15 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {currentIndex === total - 1 && (onStartQuestions || questionsHref || onStartTasks) ? (
            <div className="flex items-center gap-5">
              {onStartTasks ? (
                <button
                  type="button"
                  onClick={onStartTasks}
                  className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-black opacity-50 transition-opacity hover:opacity-100 cursor-pointer"
                >
                  Tasks
                </button>
              ) : null}
              {onStartQuestions ? (
                <button
                  type="button"
                  onClick={onStartQuestions}
                  className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#DF6951] opacity-90 transition-opacity hover:opacity-100 cursor-pointer"
                >
                  <span>Attempt Questions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : questionsHref ? (
                <Link
                  href={questionsHref}
                  className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#DF6951] opacity-90 transition-opacity hover:opacity-100"
                >
                  <span>Attempt Questions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === total - 1}
              aria-label="Next slide"
              className="p-2 opacity-50 transition-opacity hover:opacity-100 disabled:opacity-15 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
