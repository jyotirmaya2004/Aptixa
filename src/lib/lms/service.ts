import { createAdminClient } from '@/lib/supabase/admin';
import {
  Course,
  CourseNode,
  Lesson,
  LearningMethod,
  MemoryTrick,
  SolvedExample,
  ExamSyllabusMapping,
  StudentLessonProgress,
  MemoryMap,
  ScenarioExample,
  FlashcardDeck,
  FlashcardItem,
  UserFlashcardProgress,
  StudyPlan,
  StudyPlanSession,
  ExamTopicWeightage,
} from './types';
import { createDefaultCurricularDecks } from './flashcard';
import { getBenchmarkScenariosForPath } from './scenario';
import { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import { WeakTopicItem } from '@/components/lms/progress/WeakTopicRadar';
import { getQuestionsByNodeOrTags } from '@/lib/question-bank/service';
import { resolveTagsForCourseNode, balanceQuestionsByTag } from '@/lib/question-bank/tags';

// In-memory cache for static courses metadata to eliminate repeated remote round-trips
let cachedCourses: { data: Course[]; timestamp: number } | null = null;
const COURSES_CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

// In-memory LRU-style cache for course nodes and child nodes
const nodePathCache = new Map<string, { data: CourseNode | null; timestamp: number }>();
const childNodesCache = new Map<string, { data: CourseNode[]; timestamp: number }>();
const NODE_CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

export async function getCourses(): Promise<Course[]> {
  const now = Date.now();
  if (cachedCourses && now - cachedCourses.timestamp < COURSES_CACHE_TTL_MS) {
    return cachedCourses.data;
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return cachedCourses?.data || [];
    }
    const result = data as Course[];
    cachedCourses = { data: result, timestamp: now };
    return result;
  } catch (err) {
    console.error('Error fetching courses from Supabase:', err);
    return cachedCourses?.data || [];
  }
}

export async function getCourseNodeByPath(path: string): Promise<CourseNode | null> {
  const now = Date.now();
  const cached = nodePathCache.get(path);
  if (cached && now - cached.timestamp < NODE_CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('course_nodes')
      .select('*')
      .eq('path', path)
      .single();

    if (error || !data) {
      nodePathCache.set(path, { data: null, timestamp: now });
      return null;
    }
    const result = data as CourseNode;
    nodePathCache.set(path, { data: result, timestamp: now });
    return result;
  } catch (err) {
    console.error('Error fetching course node from Supabase:', err);
    return null;
  }
}

export async function getChildNodes(parentId: string | null, courseBranch?: string): Promise<CourseNode[]> {
  const cacheKey = `${parentId || 'root'}_${courseBranch || 'all'}`;
  const now = Date.now();
  const cached = childNodesCache.get(cacheKey);
  if (cached && now - cached.timestamp < NODE_CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const supabase = createAdminClient();
    let query = supabase
      .from('course_nodes')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (parentId) {
      query = query.eq('parent_id', parentId);
    } else {
      query = query.is('parent_id', null);
      if (courseBranch) {
        query = query.eq('course_branch', courseBranch);
      }
    }

    const { data, error } = await query;
    if (error || !data) {
      return [];
    }
    const result = data as CourseNode[];
    childNodesCache.set(cacheKey, { data: result, timestamp: now });
    return result;
  } catch (err) {
    console.error('Error fetching child nodes from Supabase:', err);
    return [];
  }
}

export async function getLessonsForNode(courseNodeId: string): Promise<Lesson[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_node_id', courseNodeId)
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (error || !data) {
      return [];
    }
    return data as Lesson[];
  } catch (err) {
    console.error('Error fetching lessons from Supabase:', err);
    return [];
  }
}

export async function getLessonWithFullContent(lessonIdOrSlug: string): Promise<Lesson | null> {
  try {
    const supabase = createAdminClient();
    
    // Check if UUID or slug
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lessonIdOrSlug);
    let lessonQuery = supabase.from('lessons').select('*');
    if (isUuid) {
      lessonQuery = lessonQuery.eq('id', lessonIdOrSlug);
    } else {
      lessonQuery = lessonQuery.eq('slug', lessonIdOrSlug);
    }

    const { data: lesson, error: lessonError } = await lessonQuery.single();
    if (lessonError || !lesson) {
      return null;
    }

    const lessonId = lesson.id;

    // Fetch in parallel: sections, blocks, methods, tricks, examples
    const [sectionsRes, blocksRes, methodsRes, tricksRes, examplesRes] = await Promise.all([
      supabase
        .from('lesson_sections')
        .select('*')
        .eq('lesson_id', lessonId)
        .eq('is_published', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('lesson_blocks')
        .select('*')
        .eq('lesson_id', lessonId)
        .eq('is_published', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('learning_methods')
        .select('*')
        .eq('lesson_id', lessonId)
        .eq('is_published', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('memory_tricks')
        .select('*')
        .eq('lesson_id', lessonId)
        .eq('is_published', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('solved_examples')
        .select('*')
        .eq('lesson_id', lessonId)
        .eq('is_published', true)
        .order('display_order', { ascending: true }),
    ]);

    const blocks = blocksRes.data || [];
    const sections = (sectionsRes.data || []).map((sec) => ({
      ...sec,
      blocks: blocks.filter((b) => b.section_id === sec.id),
    }));

    return {
      ...(lesson as Lesson),
      sections,
      methods: (methodsRes.data as LearningMethod[]) || [],
      tricks: (tricksRes.data as MemoryTrick[]) || [],
      examples: (examplesRes.data as SolvedExample[]) || [],
    };
  } catch (err) {
    console.error('Error fetching full lesson content:', err);
    return null;
  }
}

export async function getExamSyllabusMappings(courseNodeId: string): Promise<ExamSyllabusMapping[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('exam_syllabus_mappings')
      .select('*, exam:exam_categories(*)')
      .eq('course_node_id', courseNodeId);

    if (error || !data) {
      return [];
    }
    return data as ExamSyllabusMapping[];
  } catch (err) {
    console.error('Error fetching exam mappings:', err);
    return [];
  }
}

export async function getStudentLessonProgress(userId: string, lessonId: string): Promise<StudentLessonProgress | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('student_lesson_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('lesson_id', lessonId)
      .maybeSingle();

    if (error || !data) {
      return null;
    }
    return data as StudentLessonProgress;
  } catch (err) {
    console.error('Error fetching student lesson progress:', err);
    return null;
  }
}

export async function getMemoryMapsForNode(courseNodeId: string): Promise<MemoryMap[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('memory_maps')
      .select('*')
      .eq('course_node_id', courseNodeId)
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (error || !data) {
      return [];
    }
    return data as MemoryMap[];
  } catch (err) {
    console.error('Error fetching memory maps from Supabase:', err);
    return [];
  }
}

export async function getScenariosForNode(
  courseNodeId: string,
  pathFallback?: string
): Promise<ScenarioExample[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('scenario_examples')
      .select('*')
      .eq('course_node_id', courseNodeId)
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data as ScenarioExample[];
    }
    if (pathFallback) {
      return getBenchmarkScenariosForPath(pathFallback);
    }
    return [];
  } catch (err) {
    console.error('Error fetching scenarios from Supabase:', err);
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
    const isSpecificSubtopic =
      (options?.descendantNodeIds || []).length === 0 &&
      (/\/analogy\/(word_analogy|number_analogy|alphabet_analogy|semantic_analogy|functional_analogy)/i.test(
        courseNode.path
      ) ||
        /\/classification\/(word_classification|number_classification|alphabet_classification|semantic_classification|pair_and_triplet_classification)/i.test(
          courseNode.path
        ) ||
        /\/series_completion\/(number_series|alphabet_series|alphanumeric_series|continuous_pattern_series|wrong_term_series)/i.test(
          courseNode.path
        ) ||
        /\/coding_decoding\/(letter_shifting_coding|opposite_and_position_coding|number_and_symbol_coding|substitution_and_sentence_coding|conditional_and_matrix_coding)/i.test(
          courseNode.path
        ) ||
        /\/alphabet_test\/(alphabetical_order_and_dictionary|letter_position_and_midway_test|letter_pair_and_gap_counting|reverse_and_half_flip_sequence|word_formation_and_scrambling)/i.test(
          courseNode.path
        ) ||
        /\/word_formation\/(can_and_cannot_form_words|selected_letter_word_formation|jumbled_letters_and_anagrams|common_prefix_and_suffix_words|sequential_word_chain_and_conditions)/i.test(
          courseNode.path
        ) ||
        /\/dictionary_order\/(standard_dictionary_arrangement|reverse_dictionary_order|prefix_and_tie_breaking_rules|sentence_and_letter_reordering|conditional_dictionary_and_transforms)/i.test(
          courseNode.path
        ) ||
        /\/mathematical_operations\/(symbol_substitution_and_bodmas|sign_and_number_interchange|equation_balancing_and_operators|coded_inequalities_and_relations|custom_operators_and_patterns)/i.test(
          courseNode.path
        ) ||
        /\/blood_relations\/(pointing_and_introducing_persons|coded_blood_relations|jumbled_family_tree_puzzles|paternal_maternal_and_in_laws|blood_relations_with_professions)/i.test(
          courseNode.path
        ) ||
        /\/direction_distance\/(cardinal_and_intercardinal_paths|angular_turns_and_clock_rotation|shadow_and_sun_position|coded_and_relative_grid_positions|seating_facing_and_reverse_path)/i.test(
          courseNode.path
        ) ||
        /\/ranking_order\/(single_person_rank_and_total|two_person_overlap_and_between|position_interchange_and_shift|comparative_height_age_marks|ratio_and_conditional_row_ranking)/i.test(
          courseNode.path
        ) ||
        /\/logical_sequence\/(size_and_spatial_hierarchy|process_and_production_lifecycle|biological_and_educational_stages|chronological_and_quantitative_scales|conditional_and_event_sequencing)/i.test(
          courseNode.path
        ) ||
        /\/syllogism\/(basic_categorical_and_venn|either_or_complementary_pairs|possibility_and_modal_syllogism|only_and_only_a_few_syllogism|reverse_syllogism_and_3_statement)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/inequality\/(direct_inequality_and_priority|comma_separated_bridge_merging|either_or_complementary_inequality|coded_inequality_magic_box|missing_symbols_reverse_inequality)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/venn_diagram\/(three_set_entity_classification|diagram_to_entity_reverse_mapping|geometric_region_counting_analysis|set_cardinality_inclusion_exclusion|survey_data_syllogistic_venn_puzzles)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/statement_conclusion\/(direct_implication_and_restatement|universal_extreme_quantifiers_and_scope|implicit_advice_and_policy_conclusions|either_or_and_dual_negation_conclusions|multi_premise_passage_and_csat_inference)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/statement_assumption\/(negation_test_and_implicit_presuppositions|advertisements_appeals_and_warnings|government_policies_and_executive_decisions|extreme_quantifiers_restatement_and_comparison|csat_passage_and_multi_clue_assumptions)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/statement_argument\/(strong_vs_weak_argument_fundamentals|scientific_economic_and_policy_arguments|ambiguous_superlative_and_bandwagon_fallacies|presupposed_conditional_and_ambiguity_checks|multi_issue_critical_and_mains_debate)/i.test(
          courseNode.path
        ) ||
        /\/02_logical_reasoning\/statement_inference\/(inference_vs_conclusion_and_fact_grounding|probable_truth_definitely_true_and_false_scales|quantitative_ratio_and_trend_inferences|conditional_scope_and_overgeneralization_traps|multi_premise_policy_and_csat_inference)/i.test(
          courseNode.path
        ));
    const effectiveTagSlugs =
      isSpecificSubtopic && tagSlugs[0] ? [tagSlugs[0]] : tagSlugs;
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
    const supabase = createAdminClient();
    const limit = options?.limit ?? 200;

    // Fetch questions marked as is_pyq=true OR tagged with 'pyq'
    const { data: pyqTagRow } = await supabase
      .from('question_tags')
      .select('id')
      .eq('slug', 'pyq')
      .maybeSingle();

    let taggedPyqIds: string[] = [];
    if (pyqTagRow?.id) {
      const { data: mapRows } = await supabase
        .from('question_tag_mapping')
        .select('question_id')
        .eq('tag_id', pyqTagRow.id);
      taggedPyqIds = (mapRows || []).map((m) => m.question_id);
    }

    let query = supabase
      .from('questions')
      .select(`
        id,
        question_text,
        pyq_year,
        is_pyq,
        question_options (id, option_text, option_order),
        question_answers (correct_option_id),
        question_explanations (explanation),
        exam_category:pyq_exam_id (name),
        topics (name, subjects (name)),
        question_tag_mapping (
          question_tags (id, name, slug)
        )
      `)
      .eq('status', 'published');

    if (taggedPyqIds.length > 0) {
      query = query.or(`is_pyq.eq.true,id.in.(${taggedPyqIds.slice(0, 200).join(',')})`);
    } else {
      query = query.eq('is_pyq', true);
    }

    if (options?.year) {
      query = query.eq('pyq_year', options.year);
    }

    const { data, error } = await query
      .order('pyq_year', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data) {
      return [];
    }

    let items: ExtendedPYQItem[] = (data as unknown[]).map((row: unknown) => {
      const r = row as {
        id: string;
        question_text: string;
        pyq_year?: number | null;
        question_options?: { id: string; option_text: string; option_order: number }[];
        question_answers?: { correct_option_id: string }[];
        question_explanations?: { explanation: string } | { explanation: string }[];
        exam_category?: { name: string } | null;
        topics?: { name: string; subjects?: { name: string } | null } | null;
        question_tag_mapping?: { question_tags?: { id: string; name: string; slug: string } | null }[];
      };

      const sortedOptions = [...(r.question_options || [])]
        .sort((a, b) => a.option_order - b.option_order)
        .map((o) => ({ id: o.id, option_text: o.option_text }));

      const expObj = Array.isArray(r.question_explanations)
        ? r.question_explanations[0]
        : r.question_explanations;

      const tags = (r.question_tag_mapping || [])
        .map((m) => m.question_tags)
        .filter((t): t is { id: string; name: string; slug: string } => Boolean(t));

      return {
        id: r.id,
        year: r.pyq_year || 2023,
        exam_name: r.exam_category?.name || 'Competitive Exam',
        question_text: r.question_text,
        options: sortedOptions,
        correct_option_id: r.question_answers?.[0]?.correct_option_id,
        explanation: expObj?.explanation,
        topic_name: r.topics?.name,
        subject_name: r.topics?.subjects?.name,
        tags,
      };
    });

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

    return items;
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
    const isSpecificSubtopic =
      (descendantNodeIds || []).length === 0 &&
      (/\/analogy\/(word_analogy|number_analogy|alphabet_analogy|semantic_analogy|functional_analogy)/i.test(
        pathFallback || ''
      ) ||
        /\/classification\/(word_classification|number_classification|alphabet_classification|semantic_classification|pair_and_triplet_classification)/i.test(
          pathFallback || ''
        ) ||
        /\/series_completion\/(number_series|alphabet_series|alphanumeric_series|continuous_pattern_series|wrong_term_series)/i.test(
          pathFallback || ''
        ) ||
        /\/coding_decoding\/(letter_shifting_coding|opposite_and_position_coding|number_and_symbol_coding|substitution_and_sentence_coding|conditional_and_matrix_coding)/i.test(
          pathFallback || ''
        ) ||
        /\/alphabet_test\/(alphabetical_order_and_dictionary|letter_position_and_midway_test|letter_pair_and_gap_counting|reverse_and_half_flip_sequence|word_formation_and_scrambling)/i.test(
          pathFallback || ''
        ) ||
        /\/word_formation\/(can_and_cannot_form_words|selected_letter_word_formation|jumbled_letters_and_anagrams|common_prefix_and_suffix_words|sequential_word_chain_and_conditions)/i.test(
          pathFallback || ''
        ) ||
        /\/dictionary_order\/(standard_dictionary_arrangement|reverse_dictionary_order|prefix_and_tie_breaking_rules|sentence_and_letter_reordering|conditional_dictionary_and_transforms)/i.test(
          pathFallback || ''
        ) ||
        /\/mathematical_operations\/(symbol_substitution_and_bodmas|sign_and_number_interchange|equation_balancing_and_operators|coded_inequalities_and_relations|custom_operators_and_patterns)/i.test(
          pathFallback || ''
        ) ||
        /\/blood_relations\/(pointing_and_introducing_persons|coded_blood_relations|jumbled_family_tree_puzzles|paternal_maternal_and_in_laws|blood_relations_with_professions)/i.test(
          pathFallback || ''
        ) ||
        /\/direction_distance\/(cardinal_and_intercardinal_paths|angular_turns_and_clock_rotation|shadow_and_sun_position|coded_and_relative_grid_positions|seating_facing_and_reverse_path)/i.test(
          pathFallback || ''
        ) ||
        /\/ranking_order\/(single_person_rank_and_total|two_person_overlap_and_between|position_interchange_and_shift|comparative_height_age_marks|ratio_and_conditional_row_ranking)/i.test(
          pathFallback || ''
        ) ||
        /\/logical_sequence\/(size_and_spatial_hierarchy|process_and_production_lifecycle|biological_and_educational_stages|chronological_and_quantitative_scales|conditional_and_event_sequencing)/i.test(
          pathFallback || ''
        ) ||
        /\/syllogism\/(basic_categorical_and_venn|either_or_complementary_pairs|possibility_and_modal_syllogism|only_and_only_a_few_syllogism|reverse_syllogism_and_3_statement)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/inequality\/(direct_inequality_and_priority|comma_separated_bridge_merging|either_or_complementary_inequality|coded_inequality_magic_box|missing_symbols_reverse_inequality)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/venn_diagram\/(three_set_entity_classification|diagram_to_entity_reverse_mapping|geometric_region_counting_analysis|set_cardinality_inclusion_exclusion|survey_data_syllogistic_venn_puzzles)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/statement_conclusion\/(direct_implication_and_restatement|universal_extreme_quantifiers_and_scope|implicit_advice_and_policy_conclusions|either_or_and_dual_negation_conclusions|multi_premise_passage_and_csat_inference)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/statement_assumption\/(negation_test_and_implicit_presuppositions|advertisements_appeals_and_warnings|government_policies_and_executive_decisions|extreme_quantifiers_restatement_and_comparison|csat_passage_and_multi_clue_assumptions)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/statement_argument\/(strong_vs_weak_argument_fundamentals|scientific_economic_and_policy_arguments|ambiguous_superlative_and_bandwagon_fallacies|presupposed_conditional_and_ambiguity_checks|multi_issue_critical_and_mains_debate)/i.test(
          pathFallback || ''
        ) ||
        /\/02_logical_reasoning\/statement_inference\/(inference_vs_conclusion_and_fact_grounding|probable_truth_definitely_true_and_false_scales|quantitative_ratio_and_trend_inferences|conditional_scope_and_overgeneralization_traps|multi_premise_policy_and_csat_inference)/i.test(
          pathFallback || ''
        ));
    const effectiveTagSlugs =
      isSpecificSubtopic && tagSlugs[0] ? [tagSlugs[0]] : tagSlugs;
    const nodeIds = Array.from(new Set([courseNodeId, ...(descendantNodeIds || [])]));
    const dbPyqs = await getQuestionsByNodeOrTags({
      courseNodeIds: nodeIds,
      tagSlugs: effectiveTagSlugs,
      isPyq: true,
      limit,
    });

    if (dbPyqs.length > 0) {
      // Hydrate exam category names for the matched PYQs
      const supabase = createAdminClient();
      const ids = dbPyqs.map((q) => q.id);
      const { data: examMeta } = await supabase
        .from('questions')
        .select('id, pyq_year, exam_category:pyq_exam_id(name)')
        .in('id', ids);

      const metaMap = new Map<string, { year: number; examName: string }>();
      for (const row of (examMeta || []) as unknown as Array<{
        id: string;
        pyq_year?: number | null;
        exam_category?: { name: string } | null;
      }>) {
        metaMap.set(row.id, {
          year: row.pyq_year || 2023,
          examName: row.exam_category?.name || 'Standard Exam',
        });
      }

      return dbPyqs.map((q) => {
        const meta = metaMap.get(q.id);
        return {
          id: q.id,
          year: meta?.year || q.pyq_year || 2023,
          exam_name: meta?.examName || 'Competitive Exam',
          question_text: q.question_text,
          options: (q.options || []).map((o) => ({ id: o.id, option_text: o.option_text })),
          correct_option_id: q.correct_answers?.[0],
          explanation: q.explanation?.explanation,
          tags: (q.tags || []).map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
        };
      });
    }

    if (pathFallback) {
      const normalized = pathFallback.toLowerCase();
      if (normalized.includes('train')) {
        return [
          {
            id: 'pyq-train-1',
            year: 2022,
            exam_name: 'RRB NTPC Graduate Level',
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
            year: 2021,
            exam_name: 'SBI PO Prelims',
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
      if (normalized.includes('town_planning') || normalized.includes('indus')) {
        return [
          {
            id: 'pyq-town-1',
            year: 2021,
            exam_name: 'UPSC Civil Services Prelims',
            question_text:
              'Which one of the following ancient towns is well-known for its elaborate system of water harvesting and management by building a series of dams and channelizing water into connected reservoirs?',
            options: [
              { id: '1', option_text: 'Dholavira' },
              { id: '2', option_text: 'Kalibangan' },
              { id: '3', option_text: 'Rakhigarhi' },
              { id: '4', option_text: 'Ropar' },
            ],
            explanation:
              'Dholavira in the Rann of Kutch is celebrated for its unique water harvesting engineering with large rock-cut stone reservoirs and masonry embankments.',
          },
        ];
      }
      if (normalized.includes('subject_verb') || normalized.includes('grammar')) {
        return [
          {
            id: 'pyq-grammar-1',
            year: 2023,
            exam_name: 'SSC CGL Tier-I',
            question_text:
              'Identify the segment that contains a grammatical error: "Neither the principal / nor the lecturers / was present at / the annual convocation."',
            options: [
              { id: '1', option_text: 'Neither the principal' },
              { id: '2', option_text: 'nor the lecturers' },
              { id: '3', option_text: 'was present at' },
              { id: '4', option_text: 'the annual convocation' },
            ],
            explanation:
              'Under the Rule of Proximity for "neither...nor", the verb agrees with "lecturers" (plural); hence "was present at" is erroneous and should be "were present at".',
          },
        ];
      }
    }

    return [];
  } catch (err) {
    console.error('Error fetching PYQs from Supabase:', err);
    return [];
  }
}

export async function getFlashcardDecks(lessonId?: string): Promise<FlashcardDeck[]> {
  try {
    const supabase = createAdminClient();
    let query = supabase
      .from('flashcard_decks')
      .select('*, cards:flashcard_items(*)')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (lessonId) {
      query = query.eq('lesson_id', lessonId);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return createDefaultCurricularDecks();
    }
    return data as FlashcardDeck[];
  } catch (err) {
    console.error('Error fetching flashcard decks:', err);
    return createDefaultCurricularDecks();
  }
}

export async function getFlashcardDeckById(deckId: string): Promise<FlashcardDeck | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('flashcard_decks')
      .select('*, cards:flashcard_items(*)')
      .eq('id', deckId)
      .maybeSingle();

    if (error || !data) {
      const defaults = createDefaultCurricularDecks();
      return defaults.find((d) => d.id === deckId) || defaults[0] || null;
    }
    return data as FlashcardDeck;
  } catch (err) {
    console.error('Error fetching flashcard deck by id:', err);
    const defaults = createDefaultCurricularDecks();
    return defaults.find((d) => d.id === deckId) || defaults[0] || null;
  }
}

export async function getUserDueFlashcards(userId: string): Promise<FlashcardItem[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('user_flashcard_progress')
      .select('*, card:flashcard_items(*)')
      .eq('user_id', userId)
      .lte('next_review_at', new Date().toISOString())
      .order('next_review_at', { ascending: true });

    if (error || !data) {
      return [];
    }
    const items: FlashcardItem[] = [];
    for (const row of data as (UserFlashcardProgress & { card?: FlashcardItem })[]) {
      if (row.card) {
        items.push(row.card);
      }
    }
    return items;
  } catch (err) {
    console.error('Error fetching user due flashcards:', err);
    return [];
  }
}

export async function getUserStudyPlan(userId: string): Promise<StudyPlan | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('study_plans')
      .select('*, sessions:study_plan_sessions(*)')
      .eq('user_id', userId)
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data) {
      return null;
    }
    return data as StudyPlan;
  } catch (err) {
    console.error('Error fetching user study plan:', err);
    return null;
  }
}

export async function getStudyPlanSessions(planId: string): Promise<StudyPlanSession[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('study_plan_sessions')
      .select('*')
      .eq('plan_id', planId)
      .order('scheduled_date', { ascending: true });

    if (error || !data) {
      return [];
    }
    return data as StudyPlanSession[];
  } catch (err) {
    console.error('Error fetching study plan sessions:', err);
    return [];
  }
}

export async function getExamWeightages(courseNodeId: string): Promise<ExamTopicWeightage[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('exam_topic_weightage')
      .select('*')
      .eq('course_node_id', courseNodeId);

    if (error || !data) {
      return [];
    }
    return data as ExamTopicWeightage[];
  } catch (err) {
    console.error('Error fetching exam weightages:', err);
    return [];
  }
}

export async function getUserWeakTopics(userId?: string): Promise<WeakTopicItem[]> {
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
      title: 'Monetary Policy Tools & Liquidity Adjustment Facility',
      discipline: 'General Studies',
      path: '04_General_Studies/03_Indian_Economy/Monetary_Policy',
      accuracy: 54,
      attemptsCount: 18,
    },
  ];

  if (!userId) {
    return defaultWeakTopics;
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('student_topic_progress')
      .select('*, node:course_nodes(title, path, course_branch)')
      .eq('user_id', userId)
      .order('mastery_score', { ascending: true })
      .limit(5);

    if (error || !data || data.length === 0) {
      return defaultWeakTopics;
    }

    return (data as unknown[]).map((row, idx) => {
      const r = row as {
        id: string;
        mastery_score: number;
        total_attempted: number;
        correct_count: number;
        node?: { title: string; path: string; course_branch: string };
      };
      const accuracy = r.total_attempted > 0
        ? Math.round((r.correct_count / r.total_attempted) * 100)
        : Math.round(r.mastery_score);

      return {
        id: r.id || `weak-${idx}`,
        title: r.node?.title || `Target Topic ${idx + 1}`,
        path: r.node?.path || '02_Quantitative_Aptitude/04_Time_Speed_Distance/Trains',
        accuracy,
        attemptsCount: r.total_attempted || 10,
        discipline: r.node?.course_branch || 'General Aptitude',
      };
    });
  } catch (err) {
    console.error('Error fetching user weak topics:', err);
    return defaultWeakTopics;
  }
}
