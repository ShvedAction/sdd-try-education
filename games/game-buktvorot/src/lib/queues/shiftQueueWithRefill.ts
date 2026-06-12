import { getNewLettersForLevel } from '../curriculum/queueLetterCoverage';
import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import type { Direction, DirectionQueues, RefillCursors } from '../../types';
import { pickCurriculumLetter } from './pickCurriculumLetter';
import { pickNextLetter } from './pickNextLetter';
import { shiftQueue } from './shiftQueue';

export interface ShiftQueueWithRefillResult {
  queues: DirectionQueues;
  newCursor: number;
}

export function shiftQueueWithRefill(
  queues: DirectionQueues,
  direction: Direction,
  sequence: string[],
  cursor: number,
  letterPool: string[],
): ShiftQueueWithRefillResult {
  const shifted = shiftQueue(queues[direction]);
  const intermediate: DirectionQueues = { ...queues, [direction]: shifted };
  const { letter, newCursor } = pickNextLetter(
    intermediate,
    direction,
    sequence,
    cursor,
    letterPool,
  );
  return {
    queues: { ...queues, [direction]: [...shifted, letter] },
    newCursor,
  };
}

export function applyShiftWithRefill(
  queues: DirectionQueues,
  cursors: RefillCursors,
  direction: Direction,
  sequences: Record<Direction, string[]>,
  letterPool: string[],
): { queues: DirectionQueues; refillCursors: RefillCursors } {
  const { queues: nextQueues, newCursor } = shiftQueueWithRefill(
    queues,
    direction,
    sequences[direction],
    cursors[direction],
    letterPool,
  );
  return {
    queues: nextQueues,
    refillCursors: { ...cursors, [direction]: newCursor },
  };
}

/** Curriculum refill: least-used + boost for new level letters. */
export function applyCurriculumShiftWithRefill(
  queues: DirectionQueues,
  cursors: RefillCursors,
  direction: Direction,
  level: number,
): { queues: DirectionQueues; refillCursors: RefillCursors } {
  const shifted = shiftQueue(queues[direction]);
  const intermediate: DirectionQueues = { ...queues, [direction]: shifted };
  const pool = getUnlockedLetters(level);
  const boostLetters = getNewLettersForLevel(level, pool);
  const letter = pickCurriculumLetter(intermediate, direction, pool, { boostLetters });

  return {
    queues: { ...queues, [direction]: [...shifted, letter] },
    refillCursors: { ...cursors, [direction]: cursors[direction] },
  };
}
