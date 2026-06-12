import type { Direction, DirectionQueues } from '../../types';
import { canAppendLetter } from './crossQueueRule';
import { countLettersInQueues } from '../curriculum/queueLetterCoverage';

export interface PickCurriculumLetterOptions {
  /** Letters unlocked this level — picked first among valid candidates. */
  boostLetters?: string[];
  rng?: () => number;
}

export function pickCurriculumLetter(
  queues: DirectionQueues,
  direction: Direction,
  letterPool: string[],
  options: PickCurriculumLetterOptions = {},
): string {
  const candidates = letterPool.filter((letter) => canAppendLetter(queues, direction, letter));
  if (candidates.length === 0) {
    throw new Error(`No valid letter for refill in direction "${direction}"`);
  }

  const boost = new Set(options.boostLetters ?? []);
  const boosted = candidates.filter((letter) => boost.has(letter));
  const pool = boosted.length > 0 ? boosted : candidates;

  const counts = countLettersInQueues(queues);
  const minCount = Math.min(...pool.map((letter) => counts.get(letter) ?? 0));
  const leastUsed = pool.filter((letter) => (counts.get(letter) ?? 0) === minCount);

  const rng = options.rng ?? Math.random;
  const index = Math.floor(rng() * leastUsed.length);
  return leastUsed[index] ?? leastUsed[0]!;
}
