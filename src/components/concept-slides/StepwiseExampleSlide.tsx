"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { StepwiseExampleContent } from "@/lib/concept-slides/schema";

interface StepwiseExampleSlideProps {
  content: StepwiseExampleContent;
}

export default function StepwiseExampleSlide({ content }: StepwiseExampleSlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='heading']", { y: 12, duration: 0.6 }).from(
          "[data-anim='step-row']",
          { y: 14, duration: 0.6, stagger: 0.15 },
          "-=0.3"
        );
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex w-full max-w-4xl flex-col justify-center">
      <h2
        data-anim="heading"
        className="font-serif text-3xl font-normal tracking-tight sm:text-5xl"
      >
        {content.heading}
      </h2>

      <ol className="mt-12 flex flex-col gap-6 sm:gap-7">
        {content.steps.map((step, idx) => (
          <li
            key={`${step.left}-${idx}`}
            data-anim="step-row"
            className="grid grid-cols-1 items-baseline gap-2 sm:grid-cols-[2rem_1fr_1fr] sm:gap-8"
          >
            <span className="font-sans text-xs font-medium tracking-widest opacity-30">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="font-serif text-2xl font-normal sm:text-3xl">{step.left}</span>
            <span className="font-sans text-base font-light opacity-60 sm:text-xl">
              {step.right}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
