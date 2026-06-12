import type { DirectionQueues } from '../../types';
import { getUnlockedLetters } from './getUnlockedLetters';

const DIRECTIONS = ['up', 'down', 'left', 'right'] as const;

export function countLettersInQueues(queues: DirectionQueues): Map<string, number> {
  const counts = new Map<string, number>();
  for (const dir of DIRECTIONS) {
    for (const letter of queues[dir]) {
      counts.set(letter, (counts.get(letter) ?? 0) + 1);
    }
  }
  return counts;
}

export function getMissingLetters(queues: DirectionQueues, unlocked: string[]): string[] {
  const present = new Set<string>();
  for (const dir of DIRECTIONS) {
    for (const letter of queues[dir]) {
      present.add(letter);
    }
  }
  return unlocked.filter((letter) => !present.has(letter));
}

const MAX_QUEUE_CELLS = 12; // 4 directions × length 3

/** All unlocked letters when pool fits in queues; otherwise only new letters required. */
export function assertCurriculumCoverage(
  queues: DirectionQueues,
  unlocked: string[],
  level: number,
): boolean {
  const missing = getMissingLetters(queues, unlocked);
  if (missing.length === 0) return true;

  const newLetters = getNewLettersForLevel(level, unlocked);
  const missingNew = missing.filter((letter) => newLetters.includes(letter));
  if (missingNew.length > 0) return false;

  if (unlocked.length <= MAX_QUEUE_CELLS) {
    return missing.length === 0;
  }

  return true;
}

export function assertAllLettersRepresented(queues: DirectionQueues, unlocked: string[]): boolean {
  return getMissingLetters(queues, unlocked).length === 0;
}

export function getNewLettersForLevel(level: number, unlocked: string[]): string[] {
  if (level <= 1) return [];
  const prev = new Set(getUnlockedLetters(level - 1));
  return unlocked.filter((letter) => !prev.has(letter));
}
