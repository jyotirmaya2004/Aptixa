"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { ListRevealContent } from "@/lib/concept-slides/schema";

interface ListRevealSlideProps {
  content: ListRevealContent;
}

export default function ListRevealSlide({ content }: ListRevealSlideProps) {
  const scope = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-anim='heading']", {
          y: 12,
          duration: 0.6,
          ease: "power3.out",
        });
        gsap.from("[data-anim='list-item']", {
          y: 12,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        });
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

      <ul className="mt-12 flex flex-col gap-6 sm:gap-7">
        {content.items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={`${item.label}-${idx}`} data-anim="list-item">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full flex-col items-start gap-1 text-left transition-opacity duration-500 sm:flex-row sm:items-baseline sm:gap-8 ${
                  isActive ? "opacity-100" : "opacity-30 hover:opacity-60"
                }`}
              >
                <span className="min-w-44 font-serif text-2xl font-normal sm:text-3xl">
                  {item.label}
                </span>
                <span className="font-sans text-base font-light sm:text-xl">
                  {item.detail}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
