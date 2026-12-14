import { useCallback, useEffect, useState } from 'react';
import type { PartnerKey } from '../data/types';

/**
 * Stage of one memory in the game:
 * 0 — question shown, choose whose memory to open first
 * 1 — first memory revealed, predict the other
 * 2 — second memory revealed
 * 3 — compared side by side
 */
export type Stage = 0 | 1 | 2 | 3;

export interface MemoryProgress {
  stage: Stage;
  first?: PartnerKey;
  prediction?: string;
}

export interface StoryProgress {
  index: number;
  finished: boolean;
  memories: Record<string, MemoryProgress>;
}

export interface Progress {
  stories: Record<string, StoryProgress>;
  belief?: string;
  /** Option index chosen for each question of the final quiz. */
  quiz?: number[];
}

const KEY = 'ird-progress-v1';
const empty: Progress = { stories: {} };

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Progress;
    return parsed && typeof parsed === 'object' && parsed.stories ? parsed : empty;
  } catch {
    return empty;
  }
}

function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable — progress lives in memory only */
  }
}

export const blankStory = (): StoryProgress => ({ index: 0, finished: false, memories: {} });

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => save(progress), [progress]);

  const updateStory = useCallback((id: string, fn: (s: StoryProgress) => StoryProgress) => {
    setProgress((p) => ({ ...p, stories: { ...p.stories, [id]: fn(p.stories[id] ?? blankStory()) } }));
  }, []);

  const setBelief = useCallback((belief: string | undefined) => setProgress((p) => ({ ...p, belief })), []);

  const setQuiz = useCallback((quiz: number[] | undefined) => setProgress((p) => ({ ...p, quiz })), []);

  const resetStory = useCallback((id: string) => updateStory(id, () => blankStory()), [updateStory]);

  return { progress, updateStory, setBelief, setQuiz, resetStory };
}
