'use client';

import { useState, useEffect, useCallback } from 'react';

interface ExerciseScore {
  completed: boolean;
  score: number;
  maxScore: number;
}

interface ClassProgress {
  lessonRead: boolean;
  exercises: Record<string, ExerciseScore>;
  summaryWritten: boolean;
}

interface ChapterProgress {
  classes: Record<string, ClassProgress>;
}

type ProgressStore = Record<string, ChapterProgress>;

const STORAGE_KEY = 'french-progress';

function loadProgress(): ProgressStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(store: ProgressStore) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function useProgress() {
  const [store, setStore] = useState<ProgressStore>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStore(loadProgress());
    setHydrated(true);
  }, []);

  const update = useCallback((updater: (prev: ProgressStore) => ProgressStore) => {
    setStore(prev => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const getClassProgress = useCallback((chapterId: string, classId: string): ClassProgress => {
    return store[chapterId]?.classes?.[classId] ?? {
      lessonRead: false,
      exercises: {},
      summaryWritten: false,
    };
  }, [store]);

  const getChapterPercent = useCallback((chapterId: string, totalClasses: number, exerciseIds: string[][]): number => {
    if (!store[chapterId] || totalClasses === 0) return 0;
    let done = 0;
    let total = 0;
    const chapter = store[chapterId];

    for (let i = 0; i < totalClasses; i++) {
      const classKey = Object.keys(chapter.classes ?? {})[i];
      if (!classKey) {
        total += 2 + (exerciseIds[i]?.length ?? 0);
        continue;
      }
      const cp = chapter.classes[classKey];
      total += 2 + (exerciseIds[i]?.length ?? 0); // lessonRead + summaryWritten + exercises
      if (cp.lessonRead) done++;
      if (cp.summaryWritten) done++;
      for (const exId of (exerciseIds[i] ?? [])) {
        if (cp.exercises[exId]?.completed) done++;
      }
    }
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }, [store]);

  const markLessonRead = useCallback((chapterId: string, classId: string) => {
    update(prev => {
      const next = { ...prev };
      if (!next[chapterId]) next[chapterId] = { classes: {} };
      if (!next[chapterId].classes[classId]) next[chapterId].classes[classId] = { lessonRead: false, exercises: {}, summaryWritten: false };
      next[chapterId].classes[classId].lessonRead = true;
      return next;
    });
  }, [update]);

  const saveExerciseResult = useCallback((chapterId: string, classId: string, exerciseId: string, score: number, maxScore: number) => {
    update(prev => {
      const next = { ...prev };
      if (!next[chapterId]) next[chapterId] = { classes: {} };
      if (!next[chapterId].classes[classId]) next[chapterId].classes[classId] = { lessonRead: false, exercises: {}, summaryWritten: false };
      next[chapterId].classes[classId].exercises[exerciseId] = { completed: true, score, maxScore };
      return next;
    });
  }, [update]);

  const saveSummary = useCallback((chapterId: string, classId: string) => {
    update(prev => {
      const next = { ...prev };
      if (!next[chapterId]) next[chapterId] = { classes: {} };
      if (!next[chapterId].classes[classId]) next[chapterId].classes[classId] = { lessonRead: false, exercises: {}, summaryWritten: false };
      next[chapterId].classes[classId].summaryWritten = true;
      return next;
    });
  }, [update]);

  return {
    hydrated,
    getClassProgress,
    getChapterPercent,
    markLessonRead,
    saveExerciseResult,
    saveSummary,
  };
}
