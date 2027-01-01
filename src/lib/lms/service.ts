import { readJsonStore } from '@/lib/json-store';
import {
  getMasterBranches,
  getStaticChildNodes,
  getStaticCourseNodeByPath,
  type CourseNode as StaticCourseNode,
} from '@/lib/courses/taxonomy';
import { getQuestions, getQuestionsByNodeOrTags } from '@/lib/question-bank/service';
import { resolveTagsForCourseNode, balanceQuestionsByTag } from '@/lib/question-bank/tags';
import { getUserProgressStore } from './user-progress';
import {
  Course,
  CourseNode,
  NodeType,
  Lesson,
  ExamSyllabusMapping,
  StudentLessonProgress,
  MemoryMap,
  ScenarioExample,
  FlashcardDeck,
  FlashcardItem,
  StudyPlan,
  StudyPlanSession,
  ExamTopicWeightage,
} from './types';
import { createDefaultCurricularDecks } from './flashcard';
import { getBenchmarkScenariosForPath } from './scenario';
import { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import { WeakTopicItem } from '@/components/lms/progress/WeakTopicRadar';

interface LmsContentStore {
  courses: Course[];
  lessons: Lesson[];
  examSyllabusMappings: ExamSyllabusMapping[];
  memoryMaps: MemoryMap[];
  scenarioExamples: ScenarioExample[];
  flashcardDecks: FlashcardDeck[];
  examTopicWeightages: ExamTopicWeightage[];
}

const LMS_CONTENT_FILE = 'lms_content.json';

function mapStaticNodeToCourseNode(node: StaticCourseNode): CourseNode {
  return {
    id: node.id,
    course_id: null,
    parent_id: node.parent_id,
    course_branch: node.course_branch,
    serial_number: node.serial_number,
    slug: node.slug,
    title: node.title,
    node_type: node.node_type as NodeType,
    depth: node.depth,
    path: node.path,
    description: node.description || null,
    difficulty: 'medium',
    display_order: node.display_order || 0,
    is_published: true,
  };
}

async function getLmsContentStore(): Promise<LmsContentStore> {
  return readJsonStore<LmsContentStore>(LMS_CONTENT_FILE, () => {
    const now = new Date().toISOString();
    const branches = getMasterBranches();
    const courses: Course[] = branches.map((b, idx) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      serial_number: b.serial_number,
      description: b.description || null,
      category: b.category || 'Exam Pathways',
      icon_name: null,
      display_order: idx + 1,
      is_published: true,
      created_at: now,
      updated_at: now,
    }));

    return {
      courses,
      lessons: [],
      examSyllabusMappings: [],
      memoryMaps: [],
      scenarioExamples: [],
      flashcardDecks: createDefaultCurricularDecks(),
      examTopicWeightages: [],
    };
  });
}

export async function getCourses(): Promise<Course[]> {
  try {
    const store = await getLmsContentStore();
    if (store.courses.length > 0) {
      return store.courses
        .filter((c) => c.is_published)
        .sort((a, b) => a.display_order - b.display_order);
    }
    const now = new Date().toISOString();
    return getMasterBranches().map((b, idx) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      serial_number: b.serial_number,
      description: b.description || null,
      category: b.category || 'Exam Pathways',
      icon_name: null,
      display_order: idx + 1,
      is_published: true,
      created_at: now,
      updated_at: now,
    }));
  } catch {
    return [];
  }
}

export async function getCourseNodeByPath(path: string): Promise<CourseNode | null> {
  const staticNode = getStaticCourseNodeByPath(path);
  return staticNode ? mapStaticNodeToCourseNode(staticNode) : null;
}

export async function getChildNodes(
  parentId: string | null,
  courseBranch?: string
): Promise<CourseNode[]> {
  if (parentId) {
    return getStaticChildNodes(parentId).map(mapStaticNodeToCourseNode);
  }
  const branches = getMasterBranches();
  const filtered = courseBranch
    ? branches.filter((b) => b.course_branch === courseBranch)
    : branches;
  return filtered.map(mapStaticNodeToCourseNode);
}

export async function getLessonsForNode(courseNodeId: string): Promise<Lesson[]> {
const PATH_TO_LMS_LESSON_ID: Array<[RegExp, string]> = [
  [/02_Quantitative_Aptitude\/(01_Number_System|14_Approximation_and_Simplification)/i, 'lesson-quant-number-system'],
  [/02_Quantitative_Aptitude\/02_Arithmetic/i, 'lesson-quant-arithmetic'],
  [/02_Quantitative_Aptitude\/(03_Time_and_Work|04_Time_Speed_Distance)/i, 'lesson-quant-time-work-motion'],
  [/02_Quantitative_Aptitude\/(05_Algebra|12_Sequence_and_Series)/i, 'lesson-quant-algebra-series'],
  [/02_Quantitative_Aptitude\/(10_Probability|11_Permutation_and_Combination)/i, 'lesson-quant-combinatorics-probability'],
  [/02_Quantitative_Aptitude\/(06_Geometry|07_Mensuration|08_Trigonometry)/i, 'lesson-quant-geometry-mensuration-trig'],
  [/02_Quantitative_Aptitude\/(09_Data_Interpretation|13_Statistics)/i, 'lesson-quant-di-statistics'],
  [/01_Reasoning_Ability\/(05_Deductive_Reasoning|06_Inductive_Reasoning)/i, 'lesson-reasoning-deductive-inductive'],
  [/01_Reasoning_Ability\/03_Analytical_Reasoning/i, 'lesson-reasoning-analytical'],
  [/01_Reasoning_Ability\/04_Critical_Reasoning/i, 'lesson-reasoning-critical'],
  [/01_Reasoning_Ability\/(07_Situational_Reasoning|08_Quantitative_Reasoning)/i, 'lesson-reasoning-situational-quantitative'],
  [/01_Reasoning_Ability\/(09_Data_Information_Reasoning|10_Miscellaneous_Reasoning)/i, 'lesson-reasoning-data-info-misc'],
];

export function resolveLmsSubjectLessonId(nodePath?: string): string | null {
  if (!nodePath) return null;
  for (const [pattern, lessonId] of PATH_TO_LMS_LESSON_ID) {
    if (pattern.test(nodePath)) return lessonId;
  }
  return null;
}

export async function getLessonsForNode(
  courseNodeId: string,
  nodePath?: string
): Promise<Lesson[]> {
  try {
    const store = await getLmsContentStore();
    const direct = store.lessons
      .filter((l) => l.course_node_id === courseNodeId && l.is_published)
      .sort((a, b) => a.display_order - b.display_order);
    if (direct.length > 0) return direct;

    const mappedLessonId = resolveLmsSubjectLessonId(nodePath);
    if (mappedLessonId) {
      return store.lessons.filter((l) => l.id === mappedLessonId && l.is_published);
    }
    return [];
  } catch {
    return [];
  }
}

export async function getLessonWithFullContent(
  lessonIdOrSlug: string
): Promise<Lesson | null> {
  try {
    const store = await getLmsContentStore();
    const lesson = store.lessons.find(
      (l) => l.id === lessonIdOrSlug || l.slug === lessonIdOrSlug
    );
    if (!lesson) return null;
    return {
      ...lesson,
      sections: lesson.sections || [],
      methods: lesson.methods || [],
      tricks: lesson.tricks || [],
      examples: lesson.examples || [],
    };
  } catch {
    return null;
  }
}

export async function getExamSyllabusMappings(
  courseNodeId: string
): Promise<ExamSyllabusMapping[]> {
  try {
    const store = await getLmsContentStore();
    return store.examSyllabusMappings.filter((m) => m.course_node_id === courseNodeId);
  } catch {
    return [];
  }
}

export async function getStudentLessonProgress(
  lessonId: string
): Promise<StudentLessonProgress | null> {
  try {
    const progressStore = await getUserProgressStore();
    return (
      progressStore.lessonProgress.find((p) => p.lesson_id === lessonId) || null
    );
  } catch {
    return null;
  }
}

export async function getMemoryMapsForNode(
  courseNodeId: string,
  nodePath?: string
): Promise<MemoryMap[]> {
  try {
    const store = await getLmsContentStore();
    const direct = store.memoryMaps
      .filter((m) => m.course_node_id === courseNodeId && m.is_published)
      .sort((a, b) => a.display_order - b.display_order);
    if (direct.length > 0) return direct;

    const mappedLessonId = resolveLmsSubjectLessonId(nodePath);
    if (mappedLessonId) {
      return store.memoryMaps.filter((m) => m.lesson_id === mappedLessonId && m.is_published);
    }
    return [];
  } catch {
    return [];
  }
}

export async function getScenariosForNode(
  courseNodeId: string,
  pathFallback?: string
): Promise<ScenarioExample[]> {
  try {
    const store = await getLmsContentStore();
    const matched = store.scenarioExamples
      .filter((s) => s.course_node_id === courseNodeId && s.is_published)
      .sort((a, b) => a.display_order - b.display_order);

    if (matched.length > 0) {
      return matched;
    }

    const mappedLessonId = resolveLmsSubjectLessonId(pathFallback);
    if (mappedLessonId) {
      const byLesson = store.scenarioExamples.filter(
        (s) => s.lesson_id === mappedLessonId && s.is_published
      );
      if (byLesson.length > 0) return byLesson;
    }

    if (pathFallback) {
      return getBenchmarkScenariosForPath(pathFallback);
    }
    return [];
  } catch {
    if (pathFallback) {
      return getBenchmarkScenariosForPath(pathFallback);
    }
    return [];
  }
}

export interface ExtendedPYQItem extends PYQItem {
  exam_name: string;
  year: number;
  topic_name?: string;
  subject_name?: string;
  tags: { id: string; name: string; slug: string }[];
}

const SPECIFIC_SUBTOPIC_PATTERNS = [
  /\/analogy\/(word_analogy|number_analogy|alphabet_analogy|semantic_analogy|functional_analogy)/i,
  /\/classification\/(word_classification|number_classification|alphabet_classification|semantic_classification|pair_and_triplet_classification)/i,
  /\/series_completion\/(number_series|alphabet_series|alphanumeric_series|continuous_pattern_series|wrong_term_series)/i,
  /\/coding_decoding\/(letter_shifting_coding|opposite_and_position_coding|number_and_symbol_coding|substitution_and_sentence_coding|conditional_and_matrix_coding)/i,
  /\/alphabet_test\/(alphabetical_order_and_dictionary|letter_position_and_midway_test|letter_pair_and_gap_counting|reverse_and_half_flip_sequence|word_formation_and_scrambling)/i,
  /\/word_formation\/(can_and_cannot_form_words|selected_letter_word_formation|jumbled_letters_and_anagrams|common_prefix_and_suffix_words|sequential_word_chain_and_conditions)/i,
  /\/dictionary_order\/(standard_dictionary_arrangement|reverse_dictionary_order|prefix_and_tie_breaking_rules|sentence_and_letter_reordering|conditional_dictionary_and_transforms)/i,
  /\/mathematical_operations\/(symbol_substitution_and_bodmas|sign_and_number_interchange|equation_balancing_and_operators|coded_inequalities_and_relations|custom_operators_and_patterns)/i,
  /\/blood_relations\/(pointing_and_introducing_persons|coded_blood_relations|jumbled_family_tree_puzzles|paternal_maternal_and_in_laws|blood_relations_with_professions)/i,
  /\/direction_distance\/(cardinal_and_intercardinal_paths|angular_turns_and_clock_rotation|shadow_and_sun_position|coded_and_relative_grid_positions|seating_facing_and_reverse_path)/i,
  /\/ranking_order\/(single_person_rank_and_total|two_person_overlap_and_between|position_interchange_and_shift|comparative_height_age_marks|ratio_and_conditional_row_ranking)/i,
  /\/logical_sequence\/(size_and_spatial_hierarchy|process_and_production_lifecycle|biological_and_educational_stages|chronological_and_quantitative_scales|conditional_and_event_sequencing)/i,
  /\/syllogism\/(basic_categorical_and_venn|either_or_complementary_pairs|possibility_and_modal_syllogism|only_and_only_a_few_syllogism|reverse_syllogism_and_3_statement)/i,
  /\/02_logical_reasoning\/inequality\/(direct_inequality_and_priority|comma_separated_bridge_merging|either_or_complementary_inequality|coded_inequality_magic_box|missing_symbols_reverse_inequality)/i,
  /\/02_logical_reasoning\/venn_diagram\/(three_set_entity_classification|diagram_to_entity_reverse_mapping|geometric_region_counting_analysis|set_cardinality_inclusion_exclusion|survey_data_syllogistic_venn_puzzles)/i,
  /\/02_logical_reasoning\/statement_conclusion\/(direct_implication_and_restatement|universal_extreme_quantifiers_and_scope|implicit_advice_and_policy_conclusions|either_or_and_dual_negation_conclusions|multi_premise_passage_and_csat_inference)/i,
  /\/02_logical_reasoning\/statement_assumption\/(negation_test_and_implicit_presuppositions|advertisements_appeals_and_warnings|government_policies_and_executive_decisions|extreme_quantifiers_restatement_and_comparison|csat_passage_and_multi_clue_assumptions)/i,
  /\/02_logical_reasoning\/statement_argument\/(strong_vs_weak_argument_fundamentals|scientific_economic_and_policy_arguments|ambiguous_superlative_and_bandwagon_fallacies|presupposed_conditional_and_ambiguity_checks|multi_issue_critical_and_mains_debate)/i,
  /\/02_logical_reasoning\/statement_inference\/(inference_vs_conclusion_and_fact_grounding|probable_truth_definitely_true_and_false_scales|quantitative_ratio_and_trend_inferences|conditional_scope_and_overgeneralization_traps|multi_premise_policy_and_csat_inference)/i,
];

function isSpecificSubtopicPath(pathStr: string, descendantNodeIds?: string[]): boolean {
  if ((descendantNodeIds || []).length > 0) return false;
  return SPECIFIC_SUBTOPIC_PATTERNS.some((pattern) => pattern.test(pathStr));
}

export async function getPracticeQuestionsForNode(
  courseNode: Pick<CourseNode, 'id' | 'path' | 'title' | 'slug'>,
  options?: {
    lessonId?: string;
    descendantNodeIds?: string[];
    limit?: number;
  }
): Promise<PracticeQuestionItem[]> {
  try {
    const tagSlugs = resolveTagsForCourseNode(
      courseNode.path,
      courseNode.title,
      courseNode.slug
    );
    const specificSubtopic = isSpecificSubtopicPath(
      courseNode.path,
      options?.descendantNodeIds
    );
    const effectiveTagSlugs =
      specificSubtopic && tagSlugs[0] ? [tagSlugs[0]] : tagSlugs;
    const nodeIds = Array.from(
      new Set([courseNode.id, ...(options?.descendantNodeIds || [])])
    );

    const questions = await getQuestionsByNodeOrTags({
      courseNodeIds: nodeIds,
      lessonId: options?.lessonId,
      tagSlugs: effectiveTagSlugs,
      isPyq: false,
      limit: options?.limit ?? 150,
    });

    return questions.map((q) => ({
      id: q.id,
      question_text: q.question_text,
      difficulty: q.difficulty,
      question_type: q.question_type,
      image_url: q.image_url,
      passage_context: q.passage_context,
      marks: q.marks,
      negative_marks: q.negative_marks,
      topic_name: q.topic?.name || null,
      is_pyq: Boolean(q.is_pyq),
      tags: (q.tags || []).map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
      options: (q.options || []).map((o) => ({
        id: o.id,
        option_text: o.option_text,
        option_order: o.option_order,
      })),
    }));
  } catch (err) {
    console.error('Error fetching practice questions for node:', err);
    return [];
  }
}

export async function getAllPYQs(options?: {
  tags?: string[];
  exam?: string;
  year?: number;
  limit?: number;
}): Promise<ExtendedPYQItem[]> {
  try {
    const limit = options?.limit ?? 200;
    const { questions } = await getQuestions({
      status: 'published',
      is_pyq: true,
      tags: options?.tags,
      limit: 500,
    });

    let items: ExtendedPYQItem[] = questions.map((q) => ({
      id: q.id,
      year: q.pyq_year || 2023,
      exam_name: q.source?.source_reference || 'Competitive Exam',
      question_text: q.question_text,
      options: (q.options || [])
        .slice()
        .sort((a, b) => a.option_order - b.option_order)
        .map((o) => ({ id: o.id, option_text: o.option_text })),
      correct_option_id: q.correct_answers?.[0],
      explanation: q.explanation?.explanation,
      topic_name: q.topic?.name,
      subject_name: q.subject?.name,
      tags: (q.tags || []).map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
    }));

    if (options?.year) {
      items = items.filter((item) => item.year === options.year);
    }

    if (options?.exam) {
      const examLower = options.exam.toLowerCase();
      items = items.filter((item) => item.exam_name.toLowerCase().includes(examLower));
    }

    if (options?.tags && options.tags.length > 0) {
      const wanted = new Set(options.tags.map((t) => t.toLowerCase()));
      items = items.filter((item) =>
        item.tags.some((t) => wanted.has(t.slug.toLowerCase()))
      );
      items = balanceQuestionsByTag(items, options.tags, limit);
    }

    return items.slice(0, limit);
  } catch (err) {
    console.error('Error fetching all PYQs:', err);
    return [];
  }
}

export async function getPYQsForNode(
  courseNodeId: string,
  pathFallback?: string,
  limit: number = 30,
  nodeTitle?: string,
  nodeSlug?: string,
  descendantNodeIds?: string[]
): Promise<PYQItem[]> {
  try {
    const tagSlugs = resolveTagsForCourseNode(
      pathFallback || '',
      nodeTitle,
      nodeSlug
    );
    const specificSubtopic = isSpecificSubtopicPath(
      pathFallback || '',
      descendantNodeIds
    );
    const effectiveTagSlugs =
      specificSubtopic && tagSlugs[0] ? [tagSlugs[0]] : tagSlugs;
    const nodeIds = Array.from(new Set([courseNodeId, ...(descendantNodeIds || [])]));
    const bankPyqs = await getQuestionsByNodeOrTags({
      courseNodeIds: nodeIds,
      tagSlugs: effectiveTagSlugs,
      isPyq: true,
      limit,
    });

    if (bankPyqs.length > 0) {
      return bankPyqs.map((q) => ({
        id: q.id,
        year: q.pyq_year || 2023,
        exam_name: q.source?.source_reference || 'Competitive Exam',
        question_text: q.question_text,
        options: (q.options || []).map((o) => ({ id: o.id, option_text: o.option_text })),
        correct_option_id: q.correct_answers?.[0],
        explanation: q.explanation?.explanation,
        tags: (q.tags || []).map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
      }));
    }

    if (pathFallback) {
      const normalized = pathFallback.toLowerCase();
      if (normalized.includes('train')) {
        return [
          {
            id: 'pyq-train-1',
            year: 2024,
            exam_name: 'TCS NQT Placement Drive',
            question_text:
              'A train running at 54 km/h crosses a 250m long platform in 30 seconds. What is the length of the train in meters?',
            options: [
              { id: '1', option_text: '150 meters' },
              { id: '2', option_text: '200 meters' },
              { id: '3', option_text: '250 meters' },
              { id: '4', option_text: '180 meters' },
            ],
            explanation:
              'Speed = 54 * (5/18) = 15 m/s. Total distance = Speed * Time = 15 * 30 = 450 meters. Total distance = Length of train + Length of platform -> Length of train = 450 - 250 = 200 meters.',
          },
        ];
      }
      if (normalized.includes('syllogism')) {
        return [
          {
            id: 'pyq-syl-1',
            year: 2024,
            exam_name: 'Accenture Cognitive Assessment',
            question_text:
              'Statements: All bags are cakes. All lamps are cakes. Conclusions: I. Some lamps are bags. II. No lamp is bag.',
            options: [
              { id: '1', option_text: 'Only conclusion I follows' },
              { id: '2', option_text: 'Only conclusion II follows' },
              { id: '3', option_text: 'Either conclusion I or II follows' },
              { id: '4', option_text: 'Neither conclusion I nor II follows' },
            ],
            explanation:
              'Conclusions I and II form an Either-Or complementary pair (Some + No) sharing identical subject and predicate, where neither individually follows definitively.',
          },
        ];
      }
    }

    return [];
  } catch (err) {
    console.error('Error fetching PYQs:', err);
    return [];
  }
}

export async function getFlashcardDecks(lessonId?: string): Promise<FlashcardDeck[]> {
  try {
    const store = await getLmsContentStore();
    const decks =
      store.flashcardDecks.length > 0
        ? store.flashcardDecks
        : createDefaultCurricularDecks();
    const published = decks.filter((d) => d.is_published);
    const filtered = lessonId
      ? published.filter((d) => d.lesson_id === lessonId)
      : published;
    return filtered.length > 0 ? filtered : createDefaultCurricularDecks();
  } catch {
    return createDefaultCurricularDecks();
  }
}

export async function getFlashcardDeckById(deckId: string): Promise<FlashcardDeck | null> {
  try {
    const decks = await getFlashcardDecks();
    return decks.find((d) => d.id === deckId) || decks[0] || null;
  } catch {
    const defaults = createDefaultCurricularDecks();
    return defaults.find((d) => d.id === deckId) || defaults[0] || null;
  }
}

export async function getUserDueFlashcards(): Promise<FlashcardItem[]> {
  try {
    const [progressStore, decks] = await Promise.all([
      getUserProgressStore(),
      getFlashcardDecks(),
    ]);
    const nowIso = new Date().toISOString();
    const cardMap = new Map<string, FlashcardItem>();
    for (const deck of decks) {
      for (const card of deck.cards || []) {
        cardMap.set(card.id, card);
      }
    }

    const due = progressStore.flashcardProgress
      .filter((p) => p.next_review_at <= nowIso)
      .sort((a, b) => a.next_review_at.localeCompare(b.next_review_at));

    const items: FlashcardItem[] = [];
    for (const row of due) {
      const card = cardMap.get(row.flashcard_item_id);
      if (card) items.push(card);
    }
    return items;
  } catch {
    return [];
  }
}

export async function getUserStudyPlan(): Promise<StudyPlan | null> {
  try {
    const progressStore = await getUserProgressStore();
    const plan = progressStore.studyPlans.find((p) => p.is_active);
    if (!plan) return null;
    const sessions = progressStore.studyPlanSessions
      .filter((s) => s.plan_id === plan.id)
      .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date));
    return { ...plan, sessions };
  } catch {
    return null;
  }
}

export async function getStudyPlanSessions(planId: string): Promise<StudyPlanSession[]> {
  try {
    const progressStore = await getUserProgressStore();
    return progressStore.studyPlanSessions
      .filter((s) => s.plan_id === planId)
      .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date));
  } catch {
    return [];
  }
}

export async function getExamWeightages(
  courseNodeId: string
): Promise<ExamTopicWeightage[]> {
  try {
    const store = await getLmsContentStore();
    return store.examTopicWeightages.filter((w) => w.course_node_id === courseNodeId);
  } catch {
    return [];
  }
}

export async function getUserWeakTopics(): Promise<WeakTopicItem[]> {
  const defaultWeakTopics: WeakTopicItem[] = [
    {
      id: 'w1',
      title: 'Permutations & Circular Arrangements',
      discipline: 'Quantitative Aptitude',
      path: '02_Quantitative_Aptitude/08_Permutation_Combination/Circular_Arrangements',
      accuracy: 42,
      attemptsCount: 24,
    },
    {
      id: 'w2',
      title: 'Conditional Syllogism (Only A Few Cases)',
      discipline: 'Reasoning Ability',
      path: '01_Reasoning_Ability/02_Logical_Reasoning/Syllogism',
      accuracy: 48,
      attemptsCount: 31,
    },
    {
      id: 'w3',
      title: 'Time, Speed & Relative Velocity (Trains)',
      discipline: 'Quantitative Aptitude',
      path: '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
      accuracy: 54,
      attemptsCount: 18,
    },
  ];

  try {
    const progressStore = await getUserProgressStore();
    const userTopics = progressStore.topicProgress
      .slice()
      .sort((a, b) => a.mastery_score - b.mastery_score)
      .slice(0, 5);

    if (userTopics.length === 0) {
      return defaultWeakTopics;
    }

    return userTopics.map((r, idx) => {
      const accuracy =
        r.total_attempted > 0
          ? Math.round((r.correct_count / r.total_attempted) * 100)
          : Math.round(r.mastery_score);

      return {
        id: r.id || `weak-${idx}`,
        title: r.title || `Target Topic ${idx + 1}`,
        path: r.path || '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
        accuracy,
        attemptsCount: r.total_attempted || 10,
        discipline: r.discipline || 'General Aptitude',
      };
    });
  } catch {
    return defaultWeakTopics;
  }
}
