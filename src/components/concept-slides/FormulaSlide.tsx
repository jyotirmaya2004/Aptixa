"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { FormulaContent } from "@/lib/concept-slides/schema";

interface FormulaSlideProps {
  content: FormulaContent;
}

export default function FormulaSlide({ content }: FormulaSlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='heading']", { y: 12, duration: 0.6 })
          .from("[data-anim='part']", {
            y: 16,
            duration: 0.6,
            stagger: 0.12,
          }, "-=0.3")
          .from("[data-anim='caption']", { y: 10, duration: 0.6 }, "-=0.3");
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex w-full max-w-5xl flex-col items-start justify-center">
      {content.heading ? (
        <h2
          data-anim="heading"
          className="font-serif text-3xl font-normal tracking-tight opacity-60 sm:text-5xl"
        >
          {content.heading}
        </h2>
      ) : null}

      <div
        className="mt-14 flex flex-wrap items-baseline gap-x-5 gap-y-4 font-serif text-5xl sm:gap-x-8 sm:text-7xl md:text-8xl"
        aria-label={`${content.a} is to ${content.b} as ${content.c} is to ${content.d}`}
      >
        <span data-anim="part" className="inline-block font-normal opacity-100">
          {content.a}
        </span>
        <span data-anim="operator" className="inline-block font-sans text-3xl font-light opacity-30 sm:text-5xl">
          :
        </span>
        <span data-anim="part" className="inline-block font-normal opacity-100">
          {content.b}
        </span>
        <span data-anim="operator" className="inline-block font-sans text-3xl font-light opacity-30 sm:text-5xl">
          ::
        </span>
        <span data-anim="part" className="inline-block font-normal opacity-100">
          {content.c}
        </span>
        <span data-anim="operator" className="inline-block font-sans text-3xl font-light opacity-30 sm:text-5xl">
          :
        </span>
        <span data-anim="part" className="inline-block font-normal opacity-100">
          {content.d}
        </span>
      </div>

      {content.relationLabel ? (
        <p
          data-anim="caption"
          className="mt-10 font-sans text-xs font-medium tracking-[0.24em] uppercase opacity-40"
        >
          {content.relationLabel}
        </p>
      ) : null}

      {content.caption ? (
        <p
          data-anim="caption"
          className="mt-4 max-w-2xl font-sans text-lg leading-relaxed font-light opacity-70 sm:text-2xl"
        >
          {content.caption}
        </p>
      ) : null}
    </div>
  );
}
