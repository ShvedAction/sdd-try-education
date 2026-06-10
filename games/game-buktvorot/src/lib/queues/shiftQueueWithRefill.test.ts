import { describe, expect, it } from 'vitest';
import { INITIAL_QUEUES, LETTER_POOL, REFILL_SEQUENCES } from '../maze/fixtures/coreLoopQueues';
import { assertUniqueHeads } from './crossQueueRule';
import { shiftQueueWithRefill } from './shiftQueueWithRefill';

describe('shiftQueueWithRefill', () => {
  it('keeps queue length at 3', () => {
    const { queues } = shiftQueueWithRefill(
      INITIAL_QUEUES,
      'up',
      REFILL_SEQUENCES.up,
      0,
      LETTER_POOL,
    );
    expect(queues.up).toHaveLength(3);
    expect(queues.up[0]).toBe('В');
  });

  it('preserves unique heads after 20 shifts', () => {
    let queues = INITIAL_QUEUES;
    let cursor = 0;
    const directions = ['up', 'down', 'left', 'right'] as const;

    for (let i = 0; i < 20; i++) {
      const dir = directions[i % directions.length];
      const result = shiftQueueWithRefill(
        queues,
        dir,
        REFILL_SEQUENCES[dir],
        cursor,
        LETTER_POOL,
      );
      queues = result.queues;
      cursor = result.newCursor;
      expect(assertUniqueHeads(queues)).toBe(true);
      expect(queues[dir]).toHaveLength(3);
    }
  });
});
