"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { TakeawayContent } from "@/lib/concept-slides/schema";

interface TakeawaySlideProps {
  content: TakeawayContent;
}

export default function TakeawaySlide({ content }: TakeawaySlideProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-anim='heading']", { y: 12, duration: 0.6 }).from(
          "[data-anim='takeaway-item']",
          { y: 16, duration: 0.7, stagger: 0.15 },
          "-=0.3"
        );
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="flex w-full max-w-5xl flex-col justify-center">
      {content.heading ? (
        <p
          data-anim="heading"
          className="font-sans text-xs font-medium tracking-[0.24em] uppercase opacity-40"
        >
          {content.heading}
        </p>
      ) : null}

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-14">
        {content.items.map((item, idx) => (
          <div key={`${item.word}-${idx}`} data-anim="takeaway-item" className="flex flex-col">
            <h3 className="font-serif text-4xl font-normal sm:text-5xl">{item.word}</h3>
            <p className="mt-4 font-sans text-base leading-relaxed font-light opacity-65 sm:text-lg">
              {item.line}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
