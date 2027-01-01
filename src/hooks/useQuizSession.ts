'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type { Question, QuestionStatus } from '@/types';
import { calculateExamScore } from '@/lib/scoring';

let legacyPurged = false;
function purgeLegacyLocalStorage() {
  if (typeof window === 'undefined' || legacyPurged) return;
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith('aptixa_session_')) {
        localStorage.removeItem(k);
      }
    }
    legacyPurged = true;
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function loadFromSessionStorage(cleanKey: string, rawKey?: string) {
  if (typeof window === 'undefined') return null;
  try {
    purgeLegacyLocalStorage();

    const raw =
      sessionStorage.getItem(cleanKey) ||
      (rawKey ? sessionStorage.getItem(rawKey) : null);

    if (!raw) return null;
    const parsed = JSON.parse(raw);

    // If an assessment was previously completed, discard to ensure a clean slate upon reopening
    if (parsed && parsed.isSubmitted) {
      sessionStorage.removeItem(cleanKey);
      if (rawKey) sessionStorage.removeItem(rawKey);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function useQuizSession(
  sessionId: string,
  initialQuestions: Question[],
  category = 'General Aptitude',
  topic = 'Placement Examination',
  customInitialTimeSeconds?: number
) {
  const totalQuestionsInput = initialQuestions.length;
  const initialTime = useMemo(() => {
    if (typeof customInitialTimeSeconds === 'number' && customInitialTimeSeconds > 0) {
      return customInitialTimeSeconds;
    }
    return totalQuestionsInput * 60;
  }, [totalQuestionsInput, customInitialTimeSeconds]);

  const cleanSessionId = useMemo(() => {
    try {
      let s = sessionId;
      while (s.includes('%')) {
        const d = decodeURIComponent(s);
        if (d === s) break;
        s = d;
      }
      return s.replace(/%2F/gi, '/');
    } catch {
      return sessionId;
    }
  }, [sessionId]);

  const storageKey = `aptixa_session_${cleanSessionId}`;
  const rawStorageKey = `aptixa_session_${sessionId}`;
  const resultStorageKey = `aptixa_result_${cleanSessionId}`;

  const mode = 'quiz' as const;

  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const [answers, setAnswers] = useState<Record<string, number | null>>({});

  const [marked, setMarked] = useState<Record<string, boolean>>({});

  const [visited, setVisited] = useState<Record<string, boolean>>(() => {
    const firstQId = initialQuestions[0]?.id;
    return firstQId ? { [firstQId]: true } : {};
  });

  const [timeRemaining, setTimeRemaining] = useState<number>(initialTime);

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const hydratedKeyRef = useRef<string | null>(null);

  // Hydrate state from sessionStorage on client mount or when sessionId changes
  useEffect(() => {
    const saved = loadFromSessionStorage(storageKey, rawStorageKey);
    const activeQuestions: Question[] =
      saved?.questions && Array.isArray(saved.questions) && saved.questions.length > 0
        ? saved.questions
        : initialQuestions;

    setQuestions(activeQuestions);
    setCurrentIndex(
      typeof saved?.currentIndex === 'number' &&
        saved.currentIndex >= 0 &&
        saved.currentIndex < activeQuestions.length
        ? saved.currentIndex
        : 0
    );
    setAnswers(saved?.answers || {});
    setMarked(saved?.marked || {});
    const v = { ...(saved?.visited || {}) };
    const firstQId = activeQuestions[0]?.id;
    if (firstQId) v[firstQId] = true;
    setVisited(v);
    setTimeRemaining(
      typeof saved?.timeRemaining === 'number' && saved.timeRemaining >= 0
        ? saved.timeRemaining
        : initialTime
    );
    setIsSubmitted(false);
    hydratedKeyRef.current = storageKey;
  }, [storageKey, rawStorageKey, initialQuestions, initialTime]);

  // Active countdown timer
  useEffect(() => {
    if (isSubmitted || timeRemaining <= 0) return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeRemaining]);

  // Save active progress to sessionStorage (and submitted snapshot to localStorage)
  useEffect(() => {
    if (hydratedKeyRef.current !== storageKey) return;
    const payload = JSON.stringify({
      sessionId,
      category,
      topic,
      mode: 'quiz',
      currentIndex,
      answers,
      marked,
      visited,
      questions,
      timeRemaining,
      isSubmitted,
      updatedAt: new Date().toISOString(),
    });
    try {
      sessionStorage.setItem(storageKey, payload);
      if (isSubmitted) {
        localStorage.setItem(resultStorageKey, payload);
      }
    } catch {
      // Ignore storage write failures
    }
  }, [storageKey, resultStorageKey, sessionId, category, topic, currentIndex, answers, marked, visited, questions, timeRemaining, isSubmitted]);

  const selectOption = useCallback(
    (optionIndex: number) => {
      if (isSubmitted) return;
      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      setAnswers((prev) => {
        if (prev[currentQ.id] === optionIndex) {
          const next = { ...prev };
          delete next[currentQ.id];
          return next;
        }
        return {
          ...prev,
          [currentQ.id]: optionIndex,
        };
      });
    },
    [currentIndex, questions, isSubmitted]
  );

  const clearAnswer = useCallback(() => {
    if (isSubmitted) return;
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: null,
    }));
  }, [currentIndex, questions, isSubmitted]);

  const toggleMarkForReview = useCallback(() => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    setMarked((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id],
    }));
  }, [currentIndex, questions]);

  const goToQuestion = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalQuestions) {
        setCurrentIndex(index);
        const targetQ = questions[index];
        if (targetQ?.id) {
          setVisited((prev) => ({ ...prev, [targetQ.id]: true }));
        }
      }
    },
    [totalQuestions, questions]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      const targetQ = questions[nextIdx];
      if (targetQ?.id) {
        setVisited((prev) => ({ ...prev, [targetQ.id]: true }));
      }
    }
  }, [currentIndex, totalQuestions, questions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      const targetQ = questions[prevIdx];
      if (targetQ?.id) {
        setVisited((prev) => ({ ...prev, [targetQ.id]: true }));
      }
    }
  }, [currentIndex, questions]);

  const submitExam = useCallback(() => {
    setIsSubmitted(true);
    const payload = JSON.stringify({
      sessionId,
      category,
      topic,
      mode: 'quiz',
      currentIndex,
      answers,
      marked,
      visited,
      questions,
      timeRemaining,
      isSubmitted: true,
      updatedAt: new Date().toISOString(),
    });
    try {
      sessionStorage.setItem(storageKey, payload);
      localStorage.setItem(resultStorageKey, payload);
    } catch {
      // Ignore storage errors
    }
  }, [storageKey, resultStorageKey, sessionId, category, topic, currentIndex, answers, marked, visited, questions, timeRemaining]);

  const getQuestionStatus = useCallback(
    (index: number): QuestionStatus => {
      const q = questions[index];
      if (!q) return 'unvisited';

      const isAns = answers[q.id] !== undefined && answers[q.id] !== null;
      const isMkd = Boolean(marked[q.id]);
      const isVis = Boolean(visited[q.id]);

      if (isMkd && isAns) return 'marked-answered';
      if (isMkd) return 'marked';
      if (isAns) return 'answered';
      if (isVis) return 'unanswered';
      return 'unvisited';
    },
    [answers, marked, visited, questions]
  );

  const stats = useMemo(() => {
    const breakdown = calculateExamScore(questions, answers);
    const attemptedCount = breakdown.answeredCount;
    const visitedIds = Object.keys(visited).filter((k) => visited[k]);
    const skippedCount = visitedIds.filter(
      (id) => answers[id] === undefined || answers[id] === null
    ).length;
    const unvisitedCount = Math.max(0, totalQuestions - visitedIds.length);

    return {
      ...breakdown,
      attemptedCount,
      skippedCount,
      unvisitedCount,
      markedCount: Object.values(marked).filter(Boolean).length,
    };
  }, [answers, marked, visited, questions, totalQuestions]);

  return {
    mode,
    setMode: () => {},
    questions,
    currentIndex,
    currentQuestion: questions[currentIndex] || null,
    totalQuestions,
    answers,
    marked,
    visited,
    timeRemaining,
    totalTime: initialTime,
    isSubmitted,
    stats,
    selectOption,
    clearAnswer,
    toggleMarkForReview,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    submitExam,
    getQuestionStatus,
  };
}
