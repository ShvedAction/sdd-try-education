import { SPACE_CHAR } from '../locale/ru/curriculum';
import type { LocaleBundle } from '../locale/types';
import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import type { Position } from '../../types';
import {
  MAX_SEGMENT_PICK_ATTEMPTS,
  minPathForSegmentCount,
  targetSegmentCounts,
} from './pathPlanConfig';
import { isSegmentCompatibleWithPool } from './filterByPool';
import { isPathLetterSequenceValid } from './isPathLetterSequenceValid';
import type { LexiconEntry, PathLetterPlan, PathSegment } from './types';

function shuffle<T>(items: T[], rng: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = result[i]!;
    result[i] = result[j]!;
    result[j] = tmp;
  }
  return result;
}

function pickFiller(
  previous: string | undefined,
  pool: readonly string[],
  rng: () => number,
): string | null {
  const candidates = pool.filter((char) => char !== previous);
  if (candidates.length === 0) return null;
  return candidates[Math.floor(rng() * candidates.length)]!;
}

function distributeGaps(total: number, slots: number): number[] {
  const base = Math.floor(total / slots);
  let remainder = total % slots;
  return Array.from({ length: slots }, () => {
    const extra = remainder > 0 ? 1 : 0;
    if (remainder > 0) remainder--;
    return base + extra;
  });
}

function pushFillerRun(
  letters: string[],
  count: number,
  pool: readonly string[],
  rng: () => number,
): boolean {
  for (let i = 0; i < count; i++) {
    const f = pickFiller(letters[letters.length - 1], pool, rng);
    if (!f) return false;
    letters.push(f);
  }
  return true;
}

/** Place segments along path: SEG₀ at start, then ␠ gap SEG₁ ␠ … ␠ gap SEGₙ [trail]. */
export function layoutSegmentsOnPath(
  pathLength: number,
  entries: readonly LexiconEntry[],
  pool: readonly string[],
  rng: () => number,
): PathLetterPlan | null {
  const n = entries.length;
  if (n === 0) return null;

  const mandatory =
    entries.reduce((sum, e) => sum + e.text.length, 0) + Math.max(0, n - 1);
  if (mandatory > pathLength) return null;

  const free = pathLength - mandatory;
  const gaps = distributeGaps(free, n);

  const letters: string[] = [];
  const segments: PathSegment[] = [];

  for (let s = 0; s < n; s++) {
    const entry = entries[s]!;
    segments.push({ text: entry.text, tier: entry.tier, startIndex: letters.length });

    for (const ch of entry.text) {
      if (letters.length > 0 && letters[letters.length - 1] === ch) return null;
      letters.push(ch);
    }

    if (s < n - 1) {
      if (letters[letters.length - 1] === SPACE_CHAR) return null;
      letters.push(SPACE_CHAR);
      if (!pushFillerRun(letters, gaps[s]!, pool, rng)) return null;
    }
  }

  if (!pushFillerRun(letters, gaps[n - 1]!, pool, rng)) return null;
  if (letters.length !== pathLength) return null;
  if (!isPathLetterSequenceValid(letters)) return null;

  return { letters, segments };
}

function pickEntryCombo(
  candidates: LexiconEntry[],
  count: number,
  rng: () => number,
): LexiconEntry[] {
  const pool = shuffle(candidates, rng);
  const picked: LexiconEntry[] = [];
  for (let i = 0; i < count && i < pool.length; i++) {
    picked.push(pool[i]!);
  }
  return picked;
}

export function pickPathLetterPlan(
  pathCells: readonly Position[],
  level: number,
  bundle: LocaleBundle,
  rng: () => number,
): PathLetterPlan | null {
  const pathLength = pathCells.length;
  if (pathLength < 2) return null;

  const pool = getUnlockedLetters(level, bundle.id);
  const unlocked = new Set(pool);
  const candidates = bundle.lexicon.filter(
    (entry) =>
      entry.minLevel <= level && isSegmentCompatibleWithPool(entry.text, unlocked),
  );
  if (candidates.length === 0) return null;

  for (const count of targetSegmentCounts(level, pathLength)) {
    if (pathLength < minPathForSegmentCount(count)) continue;
    if (candidates.length < count) continue;

    for (let attempt = 0; attempt < MAX_SEGMENT_PICK_ATTEMPTS; attempt++) {
      const entries = pickEntryCombo(candidates, count, rng);
      if (entries.length < count) continue;

      const plan = layoutSegmentsOnPath(pathLength, entries, pool, rng);
      if (plan) return plan;
    }
  }

  return null;
}
