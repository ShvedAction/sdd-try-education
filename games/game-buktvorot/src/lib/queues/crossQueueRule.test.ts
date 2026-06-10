import { describe, expect, it } from 'vitest';
import { INITIAL_QUEUES } from '../maze/fixtures/coreLoopQueues';
import {
  assertUniqueHeads,
  canAppendLetter,
  getLettersInOtherQueues,
} from './crossQueueRule';

describe('crossQueueRule', () => {
  it('collects letters from other queues only', () => {
    const letters = getLettersInOtherQueues(INITIAL_QUEUES, 'up');
    expect(letters.has('Д')).toBe(true);
    expect(letters.has('Ф')).toBe(false);
  });

  it('allows repeat within same queue', () => {
    expect(canAppendLetter(INITIAL_QUEUES, 'up', 'Ф')).toBe(true);
  });

  it('rejects letter present in another queue', () => {
    expect(canAppendLetter(INITIAL_QUEUES, 'up', 'А')).toBe(false);
  });

  it('assertUniqueHeads passes for initial fixture', () => {
    expect(assertUniqueHeads(INITIAL_QUEUES)).toBe(true);
  });

  it('assertUniqueHeads fails on duplicate heads', () => {
    const bad = {
      ...INITIAL_QUEUES,
      right: ['Ф', 'О', 'Л'],
    };
    expect(assertUniqueHeads(bad)).toBe(false);
  });
});
