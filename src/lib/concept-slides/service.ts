import { readJsonStore } from "@/lib/json-store";
import { ANALOGY_CONCEPT_DECK } from "./analogy-seed";
import {
  TopicRowSchema,
  validateSlideRow,
  type Topic,
  type TopicWithSlides,
  type ValidatedSlide,
} from "./schema";

interface ConceptSlidesStore {
  topics: Topic[];
  slides: ValidatedSlide[];
}

const CONCEPT_SLIDES_FILE = "concept_slides.json";

async function loadConceptSlidesStore(): Promise<ConceptSlidesStore> {
  return readJsonStore<ConceptSlidesStore>(CONCEPT_SLIDES_FILE, () => ({
    topics: [ANALOGY_CONCEPT_DECK.topic],
    slides: [...ANALOGY_CONCEPT_DECK.slides],
  }));
}

export async function getPublishedTopics(): Promise<Topic[]> {
  try {
    const store = await loadConceptSlidesStore();
    const topics: Topic[] = [];
    for (const row of store.topics) {
      if (!row.is_published) continue;
      const parsed = TopicRowSchema.safeParse(row);
      if (parsed.success) {
        topics.push(parsed.data);
      }
    }
    return topics.sort((a, b) => a.created_at.localeCompare(b.created_at));
  } catch {
    return [];
  }
}

export async function getPublishedTopicBySlug(slug: string): Promise<TopicWithSlides | null> {
  const normalizedSlug = slug.trim().toLowerCase();
  if (!normalizedSlug) return null;

  try {
    const store = await loadConceptSlidesStore();
    const topicData = store.topics.find(
      (t) => t.slug.toLowerCase() === normalizedSlug && t.is_published
    );
    if (!topicData) {
      return null;
    }

    const parsedTopic = TopicRowSchema.safeParse(topicData);
    if (!parsedTopic.success) {
      return null;
    }

    const rawSlides = store.slides
      .filter((s) => s.topic_id === parsedTopic.data.id)
      .sort((a, b) => a.position - b.position);

    const slides: ValidatedSlide[] = [];
    for (const row of rawSlides) {
      const validated = validateSlideRow(row);
      if (validated) {
        slides.push(validated);
      }
    }

    return {
      topic: parsedTopic.data,
      slides,
    };
  } catch {
    return null;
  }
}
