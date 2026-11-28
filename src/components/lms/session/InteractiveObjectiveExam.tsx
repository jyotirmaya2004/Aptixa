'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { PracticeQuestionItem } from '../practice/LessonPracticeEngine';
import {
  evaluatePracticeAnswerAction,
  evaluateTestBatchAction,
  toggleBookmarkAction,
} from '@/app/learn/actions';
import {
  WORD_ANALOGY_PRACTICE_QUESTIONS,
  getWordAnalogyQuestionEvaluation,
} from '@/lib/lms/word-analogy-data';
import {
  ANALOGY_SUBTOPIC_BUNDLES,
  resolveAnalogySubtopicKey,
  getAnalogySubtopicQuestionEvaluation,
} from '@/lib/lms/analogy-subtopics-data';
import {
  CLASSIFICATION_SUBTOPIC_BUNDLES,
  ALL_CLASSIFICATION_PRACTICE_QUESTIONS,
  resolveClassificationSubtopicKey,
  getClassificationQuestionEvaluation,
} from '@/lib/lms/classification-data';
import {
  SERIES_SUBTOPIC_BUNDLES,
  ALL_SERIES_PRACTICE_QUESTIONS,
  resolveSeriesSubtopicKey,
  getSeriesQuestionEvaluation,
} from '@/lib/lms/series-completion-data';
import {
  CODING_SUBTOPIC_BUNDLES,
  ALL_CODING_PRACTICE_QUESTIONS,
  resolveCodingSubtopicKey,
  getCodingQuestionEvaluation,
} from '@/lib/lms/coding-decoding-data';
import {
  ALPHABET_SUBTOPIC_BUNDLES,
  ALL_ALPHABET_PRACTICE_QUESTIONS,
  resolveAlphabetSubtopicKey,
  getAlphabetQuestionEvaluation,
} from '@/lib/lms/alphabet-test-data';
import {
  WORD_FORMATION_SUBTOPIC_BUNDLES,
  ALL_WORD_FORMATION_PRACTICE_QUESTIONS,
  resolveWordFormationSubtopicKey,
  getWordFormationQuestionEvaluation,
} from '@/lib/lms/word-formation-data';
import {
  DICTIONARY_ORDER_SUBTOPIC_BUNDLES,
  ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS,
  resolveDictionaryOrderSubtopicKey,
  getDictionaryOrderQuestionEvaluation,
} from '@/lib/lms/dictionary-order-data';
import {
  MATH_OPS_SUBTOPIC_BUNDLES,
  ALL_MATH_OPS_PRACTICE_QUESTIONS,
  resolveMathOpsSubtopicKey,
  getMathOpsQuestionEvaluation,
} from '@/lib/lms/mathematical-operations-data';
import {
  BLOOD_RELATIONS_SUBTOPIC_BUNDLES,
  ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS,
  resolveBloodRelationsSubtopicKey,
  getBloodRelationsQuestionEvaluation,
} from '@/lib/lms/blood-relations-data';
import {
  DIRECTION_DISTANCE_SUBTOPIC_BUNDLES,
  ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS,
  resolveDirectionDistanceSubtopicKey,
  getDirectionDistanceQuestionEvaluation,
} from '@/lib/lms/direction-distance-data';
import {
  RANKING_ORDER_SUBTOPIC_BUNDLES,
  ALL_RANKING_ORDER_PRACTICE_QUESTIONS,
  resolveRankingOrderSubtopicKey,
  getRankingOrderQuestionEvaluation,
} from '@/lib/lms/ranking-order-data';
import {
  LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES,
  ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS,
  resolveLogicalSequenceSubtopicKey,
  getLogicalSequenceQuestionEvaluation,
} from '@/lib/lms/logical-sequence-data';
import {
  SYLLOGISM_SUBTOPIC_BUNDLES,
  ALL_SYLLOGISM_PRACTICE_QUESTIONS,
  resolveSyllogismSubtopicKey,
  getSyllogismQuestionEvaluation,
} from '@/lib/lms/syllogism-data';
import {
  INEQUALITY_SUBTOPIC_BUNDLES,
  ALL_INEQUALITY_PRACTICE_QUESTIONS,
  resolveInequalitySubtopicKey,
  getInequalityQuestionEvaluation,
} from '@/lib/lms/inequality-data';
import {
  VENN_DIAGRAM_SUBTOPIC_BUNDLES,
  ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS,
  resolveVennDiagramSubtopicKey,
  getVennDiagramQuestionEvaluation,
} from '@/lib/lms/venn-diagram-data';
import {
  STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES,
  ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS,
  resolveStatementConclusionSubtopicKey,
  getStatementConclusionQuestionEvaluation,
} from '@/lib/lms/statement-conclusion-data';
import {
  STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES,
  ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS,
  resolveStatementAssumptionSubtopicKey,
  getStatementAssumptionQuestionEvaluation,
} from '@/lib/lms/statement-assumption-data';
import {
  STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES,
  ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS,
  resolveStatementArgumentSubtopicKey,
  getStatementArgumentQuestionEvaluation,
} from '@/lib/lms/statement-argument-data';
import { QuestionNavigator, type QuestionNavItem } from './QuestionNavigator';
import { QuestionCard, type QuestionFeedbackState } from './QuestionCard';
import { cn } from '@/lib/utils';

interface InteractiveObjectiveExamProps {
  questions: PracticeQuestionItem[];
  lessonId: string;
  topicTitle?: string;
  topicPath?: string;
  onJumpToMode?: (mode: 'lesson' | 'task' | 'pyq') => void;
  onProgressChange?: (completed: number, total: number) => void;
  onUnfinishedTestChange?: (info: { active: boolean; answered: number; total: number }) => void;
}

export function InteractiveObjectiveExam({
  questions,
  lessonId,
  topicTitle,
  topicPath,
  onJumpToMode,
  onProgressChange,
  onUnfinishedTestChange,
}: InteractiveObjectiveExamProps) {
  const [examMode, setExamMode] = useState<'practice' | 'test'>('practice');

  const subtopicKey = resolveAnalogySubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const classificationKey = resolveClassificationSubtopicKey(
    `${topicTitle || ''} ${topicPath || ''}`
  );
  const seriesKey = resolveSeriesSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const codingKey = resolveCodingSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const wordFormationKey = resolveWordFormationSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const dictionaryOrderKey = resolveDictionaryOrderSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const mathOpsKey = resolveMathOpsSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const bloodRelationsKey = resolveBloodRelationsSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const directionDistanceKey = resolveDirectionDistanceSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const rankingOrderKey = resolveRankingOrderSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const logicalSequenceKey = resolveLogicalSequenceSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const syllogismKey = resolveSyllogismSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const inequalityKey = resolveInequalitySubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const vennDiagramKey = resolveVennDiagramSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const statementConclusionKey = resolveStatementConclusionSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const statementAssumptionKey = resolveStatementAssumptionSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const statementArgumentKey = resolveStatementArgumentSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);
  const alphabetKey = resolveAlphabetSubtopicKey(`${topicTitle || ''} ${topicPath || ''}`);

  const isAnalogyTopic = Boolean(
    topicTitle?.toLowerCase().includes('analogy') ||
      topicPath?.toLowerCase().includes('analogy')
  );
  const isClassificationTopic = Boolean(
    topicTitle?.toLowerCase().includes('classification') ||
      topicPath?.toLowerCase().includes('classification')
  );
  const isSeriesTopic = Boolean(
    topicTitle?.toLowerCase().includes('series') ||
      topicPath?.toLowerCase().includes('series_completion')
  );
  const isCodingTopic = Boolean(
    topicTitle?.toLowerCase().includes('coding') ||
      topicPath?.toLowerCase().includes('coding_decoding')
  );
  const isWordFormationTopic = Boolean(
    !topicPath?.toLowerCase().includes('alphabet_test') &&
      (topicTitle?.toLowerCase() === 'word formation' ||
        topicPath?.toLowerCase().includes('/word_formation'))
  );
  const isDictionaryOrderTopic = Boolean(
    !topicPath?.toLowerCase().includes('alphabet_test') &&
      (topicTitle?.toLowerCase() === 'dictionary order' ||
        topicPath?.toLowerCase().includes('/dictionary_order'))
  );
  const isVerbalMathOpsTopic = Boolean(
    topicPath?.toLowerCase().includes('01_verbal_reasoning/mathematical_operations')
  );
  const isBloodRelationsTopic = Boolean(
    topicTitle?.toLowerCase().includes('blood relation') ||
      topicPath?.toLowerCase().includes('blood_relations')
  );
  const isDirectionDistanceTopic = Boolean(
    topicTitle?.toLowerCase().includes('direction distance') ||
      topicTitle?.toLowerCase().includes('direction sense') ||
      topicPath?.toLowerCase().includes('direction_distance')
  );
  const isRankingOrderTopic = Boolean(
    !topicPath?.toLowerCase().includes('dictionary_order') &&
      !topicPath?.toLowerCase().includes('alphabet_test') &&
      (topicTitle?.toLowerCase().includes('ranking order') ||
        topicTitle?.toLowerCase().includes('ranking & order') ||
        topicPath?.toLowerCase().includes('ranking_order'))
  );
  const isLogicalSequenceTopic = Boolean(
    topicTitle?.toLowerCase().includes('logical sequence') ||
      topicTitle?.toLowerCase().includes('logical sequencing') ||
      topicPath?.toLowerCase().includes('logical_sequence')
  );
  const isSyllogismTopic = Boolean(
    topicTitle?.toLowerCase().includes('syllogism') ||
      topicPath?.toLowerCase().includes('syllogism')
  );
  const isInequalityTopic = Boolean(
    topicPath?.toLowerCase().includes('02_logical_reasoning/inequality') ||
      (topicTitle?.toLowerCase() === 'inequality' &&
        topicPath?.toLowerCase().includes('01_reasoning_ability'))
  );
  const isVennDiagramTopic = Boolean(
    !topicPath?.toLowerCase().includes('syllogism') &&
      (topicPath?.toLowerCase().includes('venn_diagram') ||
        topicTitle?.toLowerCase() === 'venn diagram')
  );
  const isStatementConclusionTopic = Boolean(
    topicPath?.toLowerCase().includes('02_logical_reasoning/statement_conclusion') ||
      topicTitle?.toLowerCase() === 'statement conclusion'
  );
  const isStatementAssumptionTopic = Boolean(
    topicPath?.toLowerCase().includes('02_logical_reasoning/statement_assumption') ||
      topicTitle?.toLowerCase() === 'statement assumption'
  );
  const isStatementArgumentTopic = Boolean(
    topicPath?.toLowerCase().includes('02_logical_reasoning/statement_argument') ||
      topicTitle?.toLowerCase() === 'statement argument'
  );
  const isAlphabetTestTopic = Boolean(
    topicTitle?.toLowerCase().includes('alphabet test') ||
      topicPath?.toLowerCase().includes('alphabet_test')
  );

  const baseQuestions = useMemo<PracticeQuestionItem[]>(() => {
    if (questions.length > 0) return questions;
    if (subtopicKey) return ANALOGY_SUBTOPIC_BUNDLES[subtopicKey].practiceQuestions;
    if (classificationKey) return CLASSIFICATION_SUBTOPIC_BUNDLES[classificationKey].practiceQuestions;
    if (seriesKey) return SERIES_SUBTOPIC_BUNDLES[seriesKey].practiceQuestions;
    if (codingKey) return CODING_SUBTOPIC_BUNDLES[codingKey].practiceQuestions;
    if (wordFormationKey) return WORD_FORMATION_SUBTOPIC_BUNDLES[wordFormationKey].practiceQuestions;
    if (dictionaryOrderKey) return DICTIONARY_ORDER_SUBTOPIC_BUNDLES[dictionaryOrderKey].practiceQuestions;
    if (mathOpsKey) return MATH_OPS_SUBTOPIC_BUNDLES[mathOpsKey].practiceQuestions;
    if (bloodRelationsKey) return BLOOD_RELATIONS_SUBTOPIC_BUNDLES[bloodRelationsKey].practiceQuestions;
    if (directionDistanceKey) return DIRECTION_DISTANCE_SUBTOPIC_BUNDLES[directionDistanceKey].practiceQuestions;
    if (rankingOrderKey) return RANKING_ORDER_SUBTOPIC_BUNDLES[rankingOrderKey].practiceQuestions;
    if (logicalSequenceKey) return LOGICAL_SEQUENCE_SUBTOPIC_BUNDLES[logicalSequenceKey].practiceQuestions;
    if (syllogismKey) return SYLLOGISM_SUBTOPIC_BUNDLES[syllogismKey].practiceQuestions;
    if (inequalityKey) return INEQUALITY_SUBTOPIC_BUNDLES[inequalityKey].practiceQuestions;
    if (vennDiagramKey) return VENN_DIAGRAM_SUBTOPIC_BUNDLES[vennDiagramKey].practiceQuestions;
    if (statementConclusionKey) return STATEMENT_CONCLUSION_SUBTOPIC_BUNDLES[statementConclusionKey].practiceQuestions;
    if (statementAssumptionKey) return STATEMENT_ASSUMPTION_SUBTOPIC_BUNDLES[statementAssumptionKey].practiceQuestions;
    if (statementArgumentKey) return STATEMENT_ARGUMENT_SUBTOPIC_BUNDLES[statementArgumentKey].practiceQuestions;
    if (alphabetKey) return ALPHABET_SUBTOPIC_BUNDLES[alphabetKey].practiceQuestions;
    if (isAnalogyTopic) return WORD_ANALOGY_PRACTICE_QUESTIONS;
    if (isClassificationTopic) return ALL_CLASSIFICATION_PRACTICE_QUESTIONS;
    if (isSeriesTopic) return ALL_SERIES_PRACTICE_QUESTIONS;
    if (isCodingTopic) return ALL_CODING_PRACTICE_QUESTIONS;
    if (isWordFormationTopic) return ALL_WORD_FORMATION_PRACTICE_QUESTIONS;
    if (isDictionaryOrderTopic) return ALL_DICTIONARY_ORDER_PRACTICE_QUESTIONS;
    if (isVerbalMathOpsTopic) return ALL_MATH_OPS_PRACTICE_QUESTIONS;
    if (isBloodRelationsTopic) return ALL_BLOOD_RELATIONS_PRACTICE_QUESTIONS;
    if (isDirectionDistanceTopic) return ALL_DIRECTION_DISTANCE_PRACTICE_QUESTIONS;
    if (isRankingOrderTopic) return ALL_RANKING_ORDER_PRACTICE_QUESTIONS;
    if (isLogicalSequenceTopic) return ALL_LOGICAL_SEQUENCE_PRACTICE_QUESTIONS;
    if (isSyllogismTopic) return ALL_SYLLOGISM_PRACTICE_QUESTIONS;
    if (isInequalityTopic) return ALL_INEQUALITY_PRACTICE_QUESTIONS;
    if (isVennDiagramTopic) return ALL_VENN_DIAGRAM_PRACTICE_QUESTIONS;
    if (isStatementConclusionTopic) return ALL_STATEMENT_CONCLUSION_PRACTICE_QUESTIONS;
    if (isStatementAssumptionTopic) return ALL_STATEMENT_ASSUMPTION_PRACTICE_QUESTIONS;
    if (isStatementArgumentTopic) return ALL_STATEMENT_ARGUMENT_PRACTICE_QUESTIONS;
    if (isAlphabetTestTopic) return ALL_ALPHABET_PRACTICE_QUESTIONS;
    return [];
  }, [
    questions,
    subtopicKey,
    classificationKey,
    seriesKey,
    codingKey,
    wordFormationKey,
    dictionaryOrderKey,
    mathOpsKey,
    bloodRelationsKey,
    directionDistanceKey,
    rankingOrderKey,
    logicalSequenceKey,
    syllogismKey,
    inequalityKey,
    vennDiagramKey,
    statementConclusionKey,
    statementAssumptionKey,
    statementArgumentKey,
    alphabetKey,
    isAnalogyTopic,
    isClassificationTopic,
    isSeriesTopic,
    isCodingTopic,
    isWordFormationTopic,
    isDictionaryOrderTopic,
    isVerbalMathOpsTopic,
    isBloodRelationsTopic,
    isDirectionDistanceTopic,
    isRankingOrderTopic,
    isLogicalSequenceTopic,
    isSyllogismTopic,
    isInequalityTopic,
    isVennDiagramTopic,
    isStatementConclusionTopic,
    isStatementAssumptionTopic,
    isStatementArgumentTopic,
    isAlphabetTestTopic,
  ]);

  const [drillQuestions, setDrillQuestions] = useState<PracticeQuestionItem[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Separate Practice Mode state so switching modes never erases saved Practice progress
  const [practiceSelectedMap, setPracticeSelectedMap] = useState<Record<string, string>>({});
  const [practiceEvalMap, setPracticeEvalMap] = useState<Record<string, QuestionFeedbackState>>({});

  // Separate Test Mode state
  const [testSelectedMap, setTestSelectedMap] = useState<Record<string, string>>({});
  const [testEvalMap, setTestEvalMap] = useState<Record<string, QuestionFeedbackState>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [isTestSubmitted, setIsTestSubmitted] = useState(false);
  const [isReviewingTestResults, setIsReviewingTestResults] = useState(false);

  // Countdown timer configuration in Test Mode (default 60s per question, optional untimed)
  const [countdownEnabled, setCountdownEnabled] = useState<boolean>(true);
  const [testSecondsLeft, setTestSecondsLeft] = useState<number>(() =>
    Math.max(baseQuestions.length * 60, 300)
  );
  const [practiceSecondsElapsed, setPracticeSecondsElapsed] = useState<number>(0);

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeQuestions = useMemo<PracticeQuestionItem[]>(() => {
    if (drillQuestions) return drillQuestions;
    return baseQuestions;
  }, [drillQuestions, baseQuestions]);

  const currentQ = activeQuestions[currentIndex] || activeQuestions[0];

  const activeSelectedMap = examMode === 'practice' ? practiceSelectedMap : testSelectedMap;
  const activeEvalMap = examMode === 'practice' ? practiceEvalMap : testEvalMap;
  const currentEval = currentQ ? activeEvalMap[currentQ.id] : undefined;

  // Notify parent of completed question count for Stage Navigation
  useEffect(() => {
    const completed =
      examMode === 'practice'
        ? Object.keys(practiceEvalMap).length
        : isTestSubmitted
        ? Object.keys(testSelectedMap).length
        : Object.keys(practiceEvalMap).length;
    onProgressChange?.(completed, baseQuestions.length);
  }, [examMode, practiceEvalMap, testSelectedMap, isTestSubmitted, baseQuestions.length, onProgressChange]);

  // Notify parent when Test Mode has an unfinished attempt (for Exit confirmation)
  useEffect(() => {
    const answered = Object.keys(testSelectedMap).length;
    onUnfinishedTestChange?.({
      active: examMode === 'test' && !isTestSubmitted && answered > 0,
      answered,
      total: activeQuestions.length,
    });
  }, [examMode, isTestSubmitted, testSelectedMap, activeQuestions.length, onUnfinishedTestChange]);

  // Practice elapsed timer
  useEffect(() => {
    if (examMode !== 'practice') return;
    const id = setInterval(() => setPracticeSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [examMode]);

  const submitTestToServer = useCallback(async () => {
    if (isSubmitting || isTestSubmitted) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const payload = activeQuestions.map((q) => ({
        questionId: q.id,
        selectedOptionId: testSelectedMap[q.id] || null,
      }));
      const res = await evaluateTestBatchAction(payload, lessonId);
      if (res.success && res.data) {
        setTestEvalMap(res.data);
      } else {
        setErrorMessage(res.error || 'Could not verify test answers on server.');
      }
      setIsTestSubmitted(true);
    } catch {
      setErrorMessage('Network error while submitting test. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [isSubmitting, isTestSubmitted, activeQuestions, testSelectedMap, lessonId]);

  // Test countdown timer (auto-submits on 0 when enabled)
  useEffect(() => {
    if (examMode !== 'test' || !countdownEnabled || isTestSubmitted) return;
    const id = setInterval(() => {
      setTestSecondsLeft((prev) => {
        if (prev <= 1) {
          void submitTestToServer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [examMode, countdownEnabled, isTestSubmitted, submitTestToServer]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = useCallback(
    async (value: string) => {
      if (!currentQ) return;
      setErrorMessage(null);

      if (examMode === 'test') {
        if (isTestSubmitted) return;
        setTestSelectedMap((prev) => ({ ...prev, [currentQ.id]: value }));
        return;
      }

      // Practice Mode: update selection immediately
      setPracticeSelectedMap((prev) => ({ ...prev, [currentQ.id]: value }));

      // For multi-select, wait for explicit "Check Answer" unless single-select / true-false
      if (currentQ.question_type === 'multiple_choice' || currentQ.question_type === 'numerical') {
        return;
      }

      if (practiceEvalMap[currentQ.id]) return;

      setIsSubmitting(true);
      try {
        const res = await evaluatePracticeAnswerAction(
          currentQ.id,
          value,
          practiceSecondsElapsed,
          lessonId
        );
        if (res.success && res.data) {
          setPracticeEvalMap((prev) => ({ ...prev, [currentQ.id]: res.data! }));
        } else {
          const localEval =
            getWordAnalogyQuestionEvaluation(currentQ.id, value) ||
            getAnalogySubtopicQuestionEvaluation(currentQ.id, value) ||
            getClassificationQuestionEvaluation(currentQ.id, value) ||
            getSeriesQuestionEvaluation(currentQ.id, value) ||
            getCodingQuestionEvaluation(currentQ.id, value) ||
            getAlphabetQuestionEvaluation(currentQ.id, value) ||
            getWordFormationQuestionEvaluation(currentQ.id, value) ||
            getDictionaryOrderQuestionEvaluation(currentQ.id, value) ||
            getMathOpsQuestionEvaluation(currentQ.id, value) ||
            getBloodRelationsQuestionEvaluation(currentQ.id, value) ||
            getDirectionDistanceQuestionEvaluation(currentQ.id, value) ||
            getRankingOrderQuestionEvaluation(currentQ.id, value) ||
            getLogicalSequenceQuestionEvaluation(currentQ.id, value) ||
            getSyllogismQuestionEvaluation(currentQ.id, value) ||
            getInequalityQuestionEvaluation(currentQ.id, value) ||
            getVennDiagramQuestionEvaluation(currentQ.id, value) ||
            getStatementConclusionQuestionEvaluation(currentQ.id, value) ||
            getStatementAssumptionQuestionEvaluation(currentQ.id, value) ||
            getStatementArgumentQuestionEvaluation(currentQ.id, value);
          if (localEval) {
            setPracticeEvalMap((prev) => ({
              ...prev,
              [currentQ.id]: { ...localEval, solution: null },
            }));
          } else {
            setErrorMessage(res.error || 'Unable to verify answer right now.');
          }
        }
      } catch {
        const localEval =
          getWordAnalogyQuestionEvaluation(currentQ.id, value) ||
          getAnalogySubtopicQuestionEvaluation(currentQ.id, value) ||
          getClassificationQuestionEvaluation(currentQ.id, value) ||
          getSeriesQuestionEvaluation(currentQ.id, value) ||
          getCodingQuestionEvaluation(currentQ.id, value) ||
          getAlphabetQuestionEvaluation(currentQ.id, value) ||
          getWordFormationQuestionEvaluation(currentQ.id, value) ||
          getDictionaryOrderQuestionEvaluation(currentQ.id, value) ||
          getMathOpsQuestionEvaluation(currentQ.id, value) ||
          getBloodRelationsQuestionEvaluation(currentQ.id, value) ||
          getDirectionDistanceQuestionEvaluation(currentQ.id, value) ||
          getRankingOrderQuestionEvaluation(currentQ.id, value) ||
          getLogicalSequenceQuestionEvaluation(currentQ.id, value) ||
          getSyllogismQuestionEvaluation(currentQ.id, value) ||
          getInequalityQuestionEvaluation(currentQ.id, value) ||
          getVennDiagramQuestionEvaluation(currentQ.id, value) ||
          getStatementConclusionQuestionEvaluation(currentQ.id, value) ||
          getStatementAssumptionQuestionEvaluation(currentQ.id, value) ||
          getStatementArgumentQuestionEvaluation(currentQ.id, value);
        if (localEval) {
          setPracticeEvalMap((prev) => ({
            ...prev,
            [currentQ.id]: { ...localEval, solution: null },
          }));
        } else {
          setErrorMessage('Network error while checking answer.');
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [currentQ, examMode, isTestSubmitted, practiceEvalMap, practiceSecondsElapsed, lessonId]
  );

  const handleCheckMultiOrNumerical = async () => {
    if (!currentQ) return;
    const val = practiceSelectedMap[currentQ.id];
    if (!val) return;
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await evaluatePracticeAnswerAction(
        currentQ.id,
        val,
        practiceSecondsElapsed,
        lessonId
      );
      if (res.success && res.data) {
        setPracticeEvalMap((prev) => ({ ...prev, [currentQ.id]: res.data! }));
      } else {
        setErrorMessage(res.error || 'Unable to verify answer.');
      }
    } catch {
      setErrorMessage('Network error while checking answer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryQuestion = () => {
    if (!currentQ || examMode !== 'practice') return;
    setPracticeSelectedMap((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setPracticeEvalMap((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  };

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
    try {
      await toggleBookmarkAction('question', currentQ.id);
    } catch {
      // Guest fallback keeps client state
    }
  };

  const handleToggleMarkForReview = useCallback(() => {
    if (!currentQ) return;
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
  }, [currentQ]);

  // Keyboard navigation (Left/Right arrows, 1-4 option shortcuts, M for review)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (
        examMode === 'test' &&
        !isTestSubmitted &&
        (e.key === 'm' || e.key === 'M')
      ) {
        e.preventDefault();
        handleToggleMarkForReview();
      } else if (
        currentQ &&
        currentQ.question_type !== 'numerical' &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const idx = Number(e.key) - 1;
        const opt = currentQ.options[idx];
        if (opt) {
          e.preventDefault();
          void handleSelectOption(opt.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeQuestions.length,
    currentQ,
    examMode,
    isTestSubmitted,
    handleToggleMarkForReview,
    handleSelectOption,
  ]);

  const scoreMetrics = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    activeQuestions.forEach((q) => {
      const selected = testSelectedMap[q.id];
      const evaluation = testEvalMap[q.id];
      if (!selected) {
        unattempted++;
      } else if (evaluation?.isCorrect) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const total = activeQuestions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, incorrect, unattempted, total, accuracy };
  }, [activeQuestions, testSelectedMap, testEvalMap]);

  const navItems: QuestionNavItem[] = useMemo(() => {
    return activeQuestions.map((q, idx) => {
      const selected = Boolean(activeSelectedMap[q.id]);
      const evaluation = activeEvalMap[q.id];
      const isMarked = examMode === 'test' && markedForReview.has(q.id);

      let state: QuestionNavItem['state'] = 'pending';
      if (idx === currentIndex) {
        state = 'current';
      } else if ((examMode === 'practice' || isTestSubmitted) && evaluation) {
        state = evaluation.isCorrect ? 'correct' : 'incorrect';
      } else if (isMarked) {
        state = 'marked';
      } else if (selected) {
        state = 'answered';
      } else if (examMode === 'test' && idx < currentIndex) {
        state = 'unanswered';
      }

      return { id: q.id, index: idx, state };
    });
  }, [activeQuestions, activeSelectedMap, activeEvalMap, examMode, markedForReview, currentIndex, isTestSubmitted]);

  const handleDrillMissed = () => {
    const missed = activeQuestions.filter((q) => {
      const evaluation = testEvalMap[q.id];
      return !testSelectedMap[q.id] || (evaluation && !evaluation.isCorrect);
    });
    if (missed.length > 0) {
      setDrillQuestions(missed);
      setExamMode('practice');
      setCurrentIndex(0);
      setIsReviewingTestResults(false);
    }
  };

  const handleResetTest = () => {
    setDrillQuestions(null);
    setCurrentIndex(0);
    setTestSelectedMap({});
    setTestEvalMap({});
    setMarkedForReview(new Set());
    setIsTestSubmitted(false);
    setIsReviewingTestResults(false);
    setTestSecondsLeft(Math.max(activeQuestions.length * 60, 300));
  };

  if (!currentQ) {
    return (
      <div className="w-full max-w-3xl mx-auto py-16 px-4 text-center space-y-4">
        <p className="font-serif text-2xl text-[#171B3A]">
          No practice questions available for this topic yet.
        </p>
        <p className="font-sans text-sm text-[#5E6282]">
          Review Previous Year Questions in the PYQ stage.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onJumpToMode?.('pyq')}
            className="px-5 py-2.5 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-xs font-sans font-medium cursor-pointer transition-colors"
          >
            Explore PYQs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto min-h-[calc(100vh-4.5rem)] flex flex-col justify-between px-4 sm:px-6 pt-3 pb-2">
      {/* Top Mode, Timer & Icon-only Matrix Row */}
      <div className="flex items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-5 text-sm sm:text-base font-display"
          role="tablist"
          aria-label="Assessment mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={examMode === 'practice'}
            onClick={() => {
              setExamMode('practice');
              setIsReviewingTestResults(false);
            }}
            className={cn(
              'py-1 transition-colors cursor-pointer',
              examMode === 'practice'
                ? 'text-[#171B3A] font-semibold'
                : 'text-[#858B9B] hover:text-[#171B3A]'
            )}
          >
            Practice
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={examMode === 'test'}
            onClick={() => {
              setExamMode('test');
            }}
            className={cn(
              'py-1 transition-colors cursor-pointer',
              examMode === 'test'
                ? 'text-[#171B3A] font-semibold'
                : 'text-[#858B9B] hover:text-[#171B3A]'
            )}
          >
            Test
          </button>
        </div>

        <div className="flex items-center gap-3">
          {examMode === 'test' && !isTestSubmitted && (
            <button
              type="button"
              onClick={() => setCountdownEnabled((prev) => !prev)}
              className="text-xs font-mono text-[#5E6282] hover:text-[#171B3A] cursor-pointer"
            >
              {countdownEnabled ? 'Timed' : 'Untimed'}
            </button>
          )}
          <div
            className="inline-flex items-center gap-1.5 font-display text-sm text-[#5E6282]"
            aria-label={examMode === 'test' ? 'Remaining test time' : 'Elapsed practice time'}
          >
            <Clock className="w-3.5 h-3.5 text-[#DF6951]" aria-hidden="true" />
            <span>
              {examMode === 'test'
                ? countdownEnabled
                  ? formatTimer(testSecondsLeft)
                  : 'Untimed'
                : formatTimer(practiceSecondsElapsed)}
            </span>
          </div>

          {!(examMode === 'test' && isTestSubmitted && !isReviewingTestResults) && (
            <QuestionNavigator
              items={navItems}
              currentIndex={currentIndex}
              onSelect={(idx) => setCurrentIndex(idx)}
              showReviewLegend={examMode === 'test'}
              label="Questions"
            />
          )}
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-[#FEF2F2] text-[#991B1B] text-xs sm:text-sm flex items-center gap-2 mt-3"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Centered Question Content Area */}
      {examMode === 'test' && isTestSubmitted && !isReviewingTestResults ? (
        <section
          aria-label="Test result summary"
          className="flex-1 flex flex-col justify-center py-8 max-w-2xl mx-auto w-full text-center space-y-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DF6951] font-semibold">
              Test Summary
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#171B3A] font-normal">
              {scoreMetrics.correct} / {scoreMetrics.total} ({scoreMetrics.accuracy}%)
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#5E6282]">
              Review every question or practice missed items.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#ECFDF5]/80">
              <span className="font-mono text-2xl font-bold text-[#059669]">
                {scoreMetrics.correct}
              </span>
              <span className="block font-sans text-xs text-[#065F46] mt-0.5">Correct</span>
            </div>
            <div className="p-4 rounded-xl bg-[#FEF2F2]/80">
              <span className="font-mono text-2xl font-bold text-[#DC2626]">
                {scoreMetrics.incorrect}
              </span>
              <span className="block font-sans text-xs text-[#991B1B] mt-0.5">Incorrect</span>
            </div>
            <div className="p-4 rounded-xl bg-[#EEF1F8]">
              <span className="font-mono text-2xl font-bold text-[#474D5E]">
                {scoreMetrics.unattempted}
              </span>
              <span className="block font-sans text-xs text-[#5E6282] mt-0.5">Unanswered</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setIsReviewingTestResults(true);
                setCurrentIndex(0);
              }}
              className="px-5 py-2.5 rounded-full bg-[#171B3A] text-white hover:bg-[#1E3A8A] text-xs sm:text-sm font-sans font-medium cursor-pointer transition-colors"
            >
              Review Answers
            </button>

            {(scoreMetrics.incorrect > 0 || scoreMetrics.unattempted > 0) && (
              <button
                type="button"
                onClick={handleDrillMissed}
                className="px-5 py-2.5 rounded-full bg-[#DF6951] text-white hover:bg-[#C9533B] text-xs sm:text-sm font-sans font-medium cursor-pointer transition-colors"
              >
                Practice Missed ({scoreMetrics.incorrect + scoreMetrics.unattempted})
              </button>
            )}

            <button
              type="button"
              onClick={handleResetTest}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EEF1F8] text-[#171B3A] hover:bg-[#E2E6F2] text-xs sm:text-sm font-sans font-medium cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retake Test</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="flex-1 flex flex-col justify-center py-6 space-y-5">
            {examMode === 'test' && isTestSubmitted && isReviewingTestResults && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#EEF1F8] text-xs font-sans text-[#171B3A]">
                <span>
                  Reviewing Test · {scoreMetrics.correct}/{scoreMetrics.total}
                </span>
                <button
                  type="button"
                  onClick={() => setIsReviewingTestResults(false)}
                  className="font-semibold cursor-pointer hover:text-[#DF6951]"
                >
                  Back to Summary
                </button>
              </div>
            )}

            <QuestionCard
              question={currentQ}
              questionNumber={currentIndex + 1}
              totalQuestions={activeQuestions.length}
              selectedOptionValue={activeSelectedMap[currentQ.id]}
              feedback={currentEval}
              revealFeedback={examMode === 'practice' || isTestSubmitted}
              isBookmarked={bookmarkedIds.has(currentQ.id)}
              isMarkedForReview={markedForReview.has(currentQ.id)}
              showMarkForReview={examMode === 'test' && !isTestSubmitted}
              allowRetry={examMode === 'practice'}
              onSelectOption={(val) => void handleSelectOption(val)}
              onToggleBookmark={() => void handleToggleBookmark()}
              onToggleMarkForReview={handleToggleMarkForReview}
              onRetry={handleRetryQuestion}
            />

            {examMode === 'practice' &&
              !currentEval &&
              (currentQ.question_type === 'multiple_choice' ||
                currentQ.question_type === 'numerical') && (
                <div>
                  <button
                    type="button"
                    disabled={!practiceSelectedMap[currentQ.id] || isSubmitting}
                    onClick={() => void handleCheckMultiOrNumerical()}
                    className="px-5 py-2.5 rounded-full bg-[#171B3A] text-white text-xs sm:text-sm font-sans font-medium disabled:opacity-40 cursor-pointer"
                  >
                    {isSubmitting ? 'Checking...' : 'Check Answer'}
                  </button>
                </div>
              )}

            {isSubmitting && (
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#5E6282]">
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Evaluating...</span>
              </div>
            )}
          </div>

          {/* Constant Pinned Bottom Navigation (No horizontal line, no shifting positions) */}
          <div className="mt-auto sticky bottom-0 bg-[#F8F9FF]/95 backdrop-blur-sm py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className={cn(
                'inline-flex items-center gap-1.5 min-w-[105px] py-2 text-sm sm:text-base font-display font-medium transition-colors',
                currentIndex === 0
                  ? 'text-[#CBD5E1] cursor-not-allowed'
                  : 'text-[#5E6282] hover:text-[#171B3A] cursor-pointer'
              )}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex items-center justify-center">
              {examMode === 'test' && !isTestSubmitted && (
                <button
                  type="button"
                  onClick={() => void submitTestToServer()}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#171B3A] text-white hover:bg-[#DF6951] text-sm sm:text-base font-display font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting
                    ? 'Submitting...'
                    : `Submit (${Object.keys(testSelectedMap).length}/${activeQuestions.length})`}
                </button>
              )}
            </div>

            {currentIndex < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))
                }
                className="inline-flex items-center justify-end gap-1.5 min-w-[105px] py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onJumpToMode?.('pyq')}
                className="inline-flex items-center justify-end gap-1.5 min-w-[105px] py-2 text-sm sm:text-base font-display font-medium text-[#171B3A] hover:text-[#DF6951] transition-colors cursor-pointer"
              >
                <span>PYQs</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
