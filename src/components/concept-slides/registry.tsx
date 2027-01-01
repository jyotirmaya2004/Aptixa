import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type {
  CompareContent,
  FormulaContent,
  ListRevealContent,
  MappingContent,
  QuizContent,
  StepwiseExampleContent,
  TakeawayContent,
  TitleContent,
  ValidatedSlide,
  VisualType,
} from "@/lib/concept-slides/schema";

type SlideComponentMap = {
  title: ComponentType<{ content: TitleContent }>;
  formula: ComponentType<{ content: FormulaContent }>;
  mapping: ComponentType<{ content: MappingContent }>;
  compare: ComponentType<{ content: CompareContent }>;
  stepwise_example: ComponentType<{ content: StepwiseExampleContent }>;
  list_reveal: ComponentType<{ content: ListRevealContent }>;
  quiz: ComponentType<{ content: QuizContent }>;
  takeaway: ComponentType<{ content: TakeawayContent }>;
};

export const SLIDE_REGISTRY: SlideComponentMap = {
  title: dynamic(() => import("./TitleSlide")),
  formula: dynamic(() => import("./FormulaSlide")),
  mapping: dynamic(() => import("./MappingSlide")),
  compare: dynamic(() => import("./CompareSlide")),
  stepwise_example: dynamic(() => import("./StepwiseExampleSlide")),
  list_reveal: dynamic(() => import("./ListRevealSlide")),
  quiz: dynamic(() => import("./QuizSlide")),
  takeaway: dynamic(() => import("./TakeawaySlide")),
};

const PRELOADERS: Record<VisualType, () => Promise<unknown>> = {
  title: () => import("./TitleSlide"),
  formula: () => import("./FormulaSlide"),
  mapping: () => import("./MappingSlide"),
  compare: () => import("./CompareSlide"),
  stepwise_example: () => import("./StepwiseExampleSlide"),
  list_reveal: () => import("./ListRevealSlide"),
  quiz: () => import("./QuizSlide"),
  takeaway: () => import("./TakeawaySlide"),
};

export function preloadSlideComponent(visualType: VisualType): void {
  void PRELOADERS[visualType]();
}

export function renderRegisteredSlide(slide: ValidatedSlide) {
  switch (slide.visual_type) {
    case "title": {
      const Comp = SLIDE_REGISTRY.title;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "formula": {
      const Comp = SLIDE_REGISTRY.formula;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "mapping": {
      const Comp = SLIDE_REGISTRY.mapping;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "compare": {
      const Comp = SLIDE_REGISTRY.compare;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "stepwise_example": {
      const Comp = SLIDE_REGISTRY.stepwise_example;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "list_reveal": {
      const Comp = SLIDE_REGISTRY.list_reveal;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "quiz": {
      const Comp = SLIDE_REGISTRY.quiz;
      return <Comp key={slide.id} content={slide.content} />;
    }
    case "takeaway": {
      const Comp = SLIDE_REGISTRY.takeaway;
      return <Comp key={slide.id} content={slide.content} />;
    }
  }
}
