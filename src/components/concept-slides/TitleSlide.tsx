"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { TitleContent } from "@/lib/concept-slides/schema";

interface TitleSlideProps {
  content: TitleContent;
}

export default function TitleSlide({ content }: TitleSlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='eyebrow']", { y: 12, duration: 0.7 })
          .from("[data-anim='title']", { y: 18, duration: 0.9 }, "-=0.4")
          .from("[data-anim='subtitle']", { y: 12, duration: 0.8 }, "-=0.5");
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex w-full max-w-4xl flex-col items-start justify-center">
      {content.eyebrow ? (
        <p
          data-anim="eyebrow"
          className="font-sans text-xs font-medium tracking-[0.28em] uppercase opacity-40"
        >
          {content.eyebrow}
        </p>
      ) : null}
      <h1
        data-anim="title"
        className="mt-6 font-serif text-6xl font-normal tracking-tight sm:text-8xl md:text-9xl"
      >
        {content.title}
      </h1>
      {content.subtitle ? (
        <p
          data-anim="subtitle"
          className="mt-8 max-w-2xl font-sans text-lg leading-relaxed font-light opacity-60 sm:text-2xl"
        >
          {content.subtitle}
        </p>
      ) : null}
    </div>
  );
}
