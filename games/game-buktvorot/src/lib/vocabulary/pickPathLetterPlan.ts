import { SPACE_CHAR } from '../locale/ru/curriculum';
import type { LocaleBundle } from '../locale/types';
import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import type { Position } from '../../types';
import { isSegmentCompatibleWithPool } from './filterByPool';
import { isPathLetterSequenceValid } from './isPathLetterSequenceValid';
import type { LexiconEntry, PathLetterPlan, PathSegment } from './types';

const MIN_PATH_FOR_TWO_SEGMENTS = 8;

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
  previous: string,
  pool: readonly string[],
  rng: () => number,
): string | null {
  const candidates = pool.filter((char) => char !== previous);
  if (candidates.length === 0) return null;
  return candidates[Math.floor(rng() * candidates.length)]!;
}

function padToPathLength(
  letters: string[],
  pathLength: number,
  pool: readonly string[],
  rng: () => number,
): string[] | null {
  const result = [...letters];
  while (result.length < pathLength) {
    const prev = result[result.length - 1]!;
    const filler = pickFiller(prev, pool, rng);
    if (!filler) return null;
    result.push(filler);
  }
  return isPathLetterSequenceValid(result) ? result : null;
}

function buildPlan(
  segmentEntries: LexiconEntry[],
  pathLength: number,
  pool: readonly string[],
  rng: () => number,
): PathLetterPlan | null {
  const letters: string[] = [];
  const segments: PathSegment[] = [];

  for (let i = 0; i < segmentEntries.length; i++) {
    if (i > 0) {
      if (letters.length > 0 && letters[letters.length - 1] === SPACE_CHAR) {
        // already spaced
      } else {
        letters.push(SPACE_CHAR);
      }
    }
    const entry = segmentEntries[i]!;
    segments.push({ text: entry.text, tier: entry.tier, startIndex: letters.length });
    letters.push(...entry.text);
  }

  const padded = padToPathLength(letters, pathLength, pool, rng);
  if (!padded) return null;

  return { letters: padded, segments };
}

function trySingleSegment(
  entry: LexiconEntry,
  pathLength: number,
  pool: readonly string[],
  rng: () => number,
): PathLetterPlan | null {
  if (entry.text.length > pathLength) return null;
  return buildPlan([entry], pathLength, pool, rng);
}

function tryTwoSegments(
  first: LexiconEntry,
  second: LexiconEntry,
  pathLength: number,
  pool: readonly string[],
  rng: () => number,
): PathLetterPlan | null {
  const minLen = first.text.length + 1 + second.text.length;
  if (minLen > pathLength) return null;
  return buildPlan([first, second], pathLength, pool, rng);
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

  const shuffled = shuffle(candidates, rng);

  if (pathLength >= MIN_PATH_FOR_TWO_SEGMENTS) {
    for (const first of shuffled) {
      for (const second of shuffled) {
        if (first === second) continue;
        const plan = tryTwoSegments(first, second, pathLength, pool, rng);
        if (plan) return plan;
      }
    }
  }

  for (const entry of shuffled) {
    const plan = trySingleSegment(entry, pathLength, pool, rng);
    if (plan) return plan;
  }

  return null;
}
