import { describe, expect, it } from 'vitest';
import { INITIAL_QUEUES, LETTER_POOL, REFILL_SEQUENCES } from '../maze/fixtures/coreLoopQueues';
import { shiftQueue } from './shiftQueue';
import { pickNextLetter } from './pickNextLetter';

describe('pickNextLetter', () => {
  it('picks first valid letter from sequence', () => {
    const shifted = {
      ...INITIAL_QUEUES,
      up: shiftQueue(INITIAL_QUEUES.up),
    };
    const result = pickNextLetter(shifted, 'up', REFILL_SEQUENCES.up, 0, LETTER_POOL);
    expect(result.letter).toBe('Е');
    expect(result.newCursor).toBe(1);
  });

  it('never picks letter from other queues', () => {
    const shifted = {
      ...INITIAL_QUEUES,
      up: shiftQueue(INITIAL_QUEUES.up),
    };
    const { letter } = pickNextLetter(shifted, 'up', REFILL_SEQUENCES.up, 0, LETTER_POOL);
    for (const dir of ['down', 'left', 'right'] as const) {
      expect(INITIAL_QUEUES[dir]).not.toContain(letter);
    }
  });
});
