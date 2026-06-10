import type { Direction, DirectionQueues, RefillCursors } from '../../types';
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
