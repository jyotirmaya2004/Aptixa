"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { QuizContent } from "@/lib/concept-slides/schema";

interface QuizSlideProps {
  content: QuizContent;
}

export default function QuizSlide({ content }: QuizSlideProps) {
  const scope = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-anim='quiz-el']", {
          y: 12,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        });
      });
    },
    { scope }
  );

  const hasAnswered = selectedIndex !== null;

  return (
    <div ref={scope} className="flex w-full max-w-3xl flex-col justify-center">
      {content.heading ? (
        <p
          data-anim="quiz-el"
          className="font-sans text-xs font-medium tracking-[0.24em] uppercase opacity-40"
        >
          {content.heading}
        </p>
      ) : null}

      <h2
        data-anim="quiz-el"
        className="mt-4 font-serif text-3xl leading-snug font-normal tracking-tight sm:text-5xl"
      >
        {content.question}
      </h2>

      <div data-anim="quiz-el" className="mt-10 flex flex-col items-start gap-4">
        {content.options.map((option, idx) => {
          const isCorrect = idx === content.correctIndex;
          const opacityClass = !hasAnswered
            ? "opacity-75 hover:opacity-100"
            : isCorrect
              ? "opacity-100 font-medium"
              : "opacity-30";

          return (
            <button
              key={`${option}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`flex items-baseline gap-5 text-left font-sans text-lg transition-opacity duration-300 sm:text-2xl ${opacityClass}`}
            >
              <span className="font-sans text-xs tracking-widest uppercase opacity-40">
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {hasAnswered ? (
        <p
          role="status"
          className="mt-10 font-sans text-base leading-relaxed font-light opacity-70 sm:text-lg"
        >
          {content.explanation}
        </p>
      ) : null}
    </div>
  );
}
