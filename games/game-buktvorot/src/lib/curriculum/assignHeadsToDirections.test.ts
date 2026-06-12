import { describe, expect, it } from 'vitest';
import { assertUniqueHeads } from '../queues/crossQueueRule';
import { assignHeadsToDirections } from './assignHeadsToDirections';

describe('assignHeadsToDirections', () => {
  it('assigns four unique heads', () => {
    const heads: [string, string, string, string] = ['О', 'А', 'Л', 'В'];
    const queues = assignHeadsToDirections(heads, 42);
    expect(assertUniqueHeads(queues)).toBe(true);
    expect(new Set([queues.up[0], queues.down[0], queues.left[0], queues.right[0]])).toEqual(
      new Set(heads),
    );
  });

  it('is deterministic for same seed', () => {
    const heads: [string, string, string, string] = ['О', 'А', 'Л', 'В'];
    const a = assignHeadsToDirections(heads, 99);
    const b = assignHeadsToDirections(heads, 99);
    expect(a).toEqual(b);
  });
});
