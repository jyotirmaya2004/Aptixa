"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { MappingContent } from "@/lib/concept-slides/schema";

interface MappingSlideProps {
  content: MappingContent;
}

export default function MappingSlide({ content }: MappingSlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='heading']", { y: 12, duration: 0.6 })
          .from(
            "[data-anim='pair-row']",
            { y: 14, duration: 0.6, stagger: 0.15 },
            "-=0.2"
          )
          .fromTo(
            "[data-anim='arrow-line']",
            { strokeDashoffset: 48 },
            { strokeDashoffset: 0, duration: 0.5, stagger: 0.15 },
            "-=0.6"
          );
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex w-full max-w-5xl flex-col justify-center">
      <h2
        data-anim="heading"
        className="font-serif text-3xl font-normal tracking-tight sm:text-5xl"
      >
        {content.heading}
      </h2>

      <div className="mt-14 flex flex-col gap-8">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-x-4 sm:gap-x-8">
          <span
            data-anim="col-label"
            className="font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40"
          >
            {content.sourceLabel}
          </span>
          <span aria-hidden="true" className="w-10 sm:w-14" />
          <span
            data-anim="col-label"
            className="text-center font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40"
          >
            {content.mappingLabel}
          </span>
          <span aria-hidden="true" className="w-10 sm:w-14" />
          <span
            data-anim="col-label"
            className="text-right font-sans text-xs font-medium tracking-[0.22em] uppercase opacity-40"
          >
            {content.targetLabel}
          </span>
        </div>

        {content.pairs.map((pair, idx) => (
          <div
            key={`${pair.source}-${idx}`}
            data-anim="pair-row"
            className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-x-4 sm:gap-x-8"
          >
            <span className="font-serif text-2xl font-normal sm:text-4xl">
              {pair.source}
            </span>

            <svg
              aria-hidden="true"
              className="h-4 w-10 sm:w-14"
              viewBox="0 0 56 16"
              fill="none"
            >
              <line
                data-anim="arrow-line"
                x1="0"
                y1="8"
                x2="48"
                y2="8"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="48"
                strokeDashoffset="0"
              />
              <path
                d="M44 4L50 8L44 12"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="text-center font-sans text-sm font-light opacity-60 sm:text-lg">
              {pair.mapping}
            </span>

            <svg
              aria-hidden="true"
              className="h-4 w-10 sm:w-14"
              viewBox="0 0 56 16"
              fill="none"
            >
              <line
                data-anim="arrow-line"
                x1="0"
                y1="8"
                x2="48"
                y2="8"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="48"
                strokeDashoffset="0"
              />
              <path
                d="M44 4L50 8L44 12"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="text-right font-serif text-2xl font-normal sm:text-4xl">
              {pair.target}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
