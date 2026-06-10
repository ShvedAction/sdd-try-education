import type { Direction, DirectionQueues } from '../../types';
import { canAppendLetter } from './crossQueueRule';

export interface PickNextLetterResult {
  letter: string;
  newCursor: number;
}

export function pickNextLetter(
  queues: DirectionQueues,
  direction: Direction,
  sequence: string[],
  cursor: number,
  letterPool: string[],
): PickNextLetterResult {
  if (sequence.length > 0) {
    for (let offset = 0; offset < sequence.length; offset++) {
      const idx = (cursor + offset) % sequence.length;
      const letter = sequence[idx];
      if (letter && canAppendLetter(queues, direction, letter)) {
        return { letter, newCursor: (idx + 1) % sequence.length };
      }
    }
  }

  for (const letter of letterPool) {
    if (canAppendLetter(queues, direction, letter)) {
      return { letter, newCursor: cursor };
    }
  }

  throw new Error(`No valid letter for refill in direction "${direction}"`);
}
