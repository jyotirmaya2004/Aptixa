"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { CompareContent } from "@/lib/concept-slides/schema";

interface CompareSlideProps {
  content: CompareContent;
}

export default function CompareSlide({ content }: CompareSlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='heading']", { y: 12, duration: 0.6 }).from(
          "[data-anim='col']",
          { y: 16, duration: 0.7, stagger: 0.15 },
          "-=0.3"
        );
      });
    },
    { scope }
  );

  const gridCols =
    content.columns.length === 2
      ? "md:grid-cols-2"
      : content.columns.length === 4
        ? "md:grid-cols-4"
        : "md:grid-cols-3";

  return (
    <div ref={scope} className="flex w-full max-w-5xl flex-col justify-center">
      <h2
        data-anim="heading"
        className="font-serif text-3xl font-normal tracking-tight sm:text-5xl"
      >
        {content.heading}
      </h2>

      <div className={`mt-14 grid grid-cols-1 gap-12 sm:gap-14 ${gridCols}`}>
        {content.columns.map((col, idx) => (
          <div key={`${col.title}-${idx}`} data-anim="col" className="flex flex-col">
            <h3 className="font-serif text-3xl font-normal sm:text-4xl">{col.title}</h3>
            {col.lead ? (
              <p className="mt-3 font-sans text-xs font-medium tracking-[0.2em] uppercase opacity-40">
                {col.lead}
              </p>
            ) : null}
            <p className="mt-5 font-sans text-base leading-relaxed font-light opacity-75 sm:text-lg">
              {col.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
