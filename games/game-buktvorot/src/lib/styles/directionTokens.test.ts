import { describe, expect, it } from 'vitest';
import { INITIAL_QUEUES } from '../maze/fixtures/coreLoopQueues';
import {
  getDirectionForHeadChar,
  getQueueHeadChars,
  isQueueHeadChar,
} from './directionTokens';

describe('directionTokens', () => {
  it('resolves head char to direction', () => {
    expect(getDirectionForHeadChar('Ф', INITIAL_QUEUES)).toBe('up');
    expect(getDirectionForHeadChar('А', INITIAL_QUEUES)).toBe('right');
    expect(getDirectionForHeadChar('Я', INITIAL_QUEUES)).toBe(null);
  });

  it('lists queue heads', () => {
    expect(getQueueHeadChars(INITIAL_QUEUES)).toEqual(['Ф', 'Д', 'Ы', 'А']);
  });

  it('detects queue head chars', () => {
    expect(isQueueHeadChar(INITIAL_QUEUES, 'Д')).toBe(true);
    expect(isQueueHeadChar(INITIAL_QUEUES, 'Я')).toBe(false);
  });
});
