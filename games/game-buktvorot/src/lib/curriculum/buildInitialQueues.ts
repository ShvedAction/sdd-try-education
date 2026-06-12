import { createSeededRandom } from '../maze/prng';
import { pickCurriculumLetter } from '../queues/pickCurriculumLetter';
import { assertUniqueHeads } from '../queues/crossQueueRule';
import type { Direction, DirectionQueues } from '../../types';
import { assignHeadsToDirections } from './assignHeadsToDirections';
import { assertCurriculumCoverage, getNewLettersForLevel } from './queueLetterCoverage';
import { getRefillPool, getUnlockedLetters } from './getUnlockedLetters';

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];
const QUEUE_LENGTH = 3;
const MAX_ATTEMPTS = 5;

function pickHeadLetters(unlocked: string[], rng: () => number): [string, string, string, string] {
  if (unlocked.length === 4) {
    return [unlocked[0], unlocked[1], unlocked[2], unlocked[3]];
  }
  const pool = [...unlocked];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return [pool[0], pool[1], pool[2], pool[3]];
}

function allLettersInPool(queues: DirectionQueues, pool: Set<string>): boolean {
  for (const dir of DIRECTIONS) {
    for (const letter of queues[dir]) {
      if (!pool.has(letter)) return false;
    }
  }
  return true;
}

function fillQueuesToLength(
  queues: DirectionQueues,
  pool: string[],
  boostLetters: string[],
  rng: () => number,
): DirectionQueues {
  const next: DirectionQueues = {
    up: [...queues.up],
    down: [...queues.down],
    left: [...queues.left],
    right: [...queues.right],
  };

  for (const dir of DIRECTIONS) {
    while (next[dir].length < QUEUE_LENGTH) {
      const letter = pickCurriculumLetter(next, dir, pool, {
        boostLetters,
        rng,
      });
      next[dir] = [...next[dir], letter];
    }
  }

  return next;
}

function buildOnce(level: number, seed: number): DirectionQueues {
  const unlocked = getUnlockedLetters(level);
  if (unlocked.length < 4) {
    throw new Error('Curriculum requires at least 4 unlocked letters');
  }

  const rng = createSeededRandom(seed);
  const heads = pickHeadLetters(unlocked, rng);
  const withHeads = assignHeadsToDirections(heads, seed + 1);
  const pool = getRefillPool(level);
  const boostLetters = getNewLettersForLevel(level, unlocked);
  const queues = fillQueuesToLength(withHeads, pool, boostLetters, rng);
  const poolSet = new Set(pool);

  if (
    !assertUniqueHeads(queues) ||
    !allLettersInPool(queues, poolSet) ||
    !assertCurriculumCoverage(queues, unlocked, level)
  ) {
    throw new Error('Invalid initial queues');
  }

  return queues;
}

export function buildInitialQueues(level: number, seed: number): DirectionQueues {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    try {
      return buildOnce(level, seed + attempt);
    } catch {
      // retry with salted seed
    }
  }
  throw new Error(`Failed to build initial queues for level ${level} after ${MAX_ATTEMPTS} attempts`);
}
