import { describe, expect, it } from 'vitest';
import { buildInitialQueues } from './buildInitialQueues';
import {
  assertCurriculumCoverage,
  getMissingLetters,
  getNewLettersForLevel,
} from './queueLetterCoverage';
import { getUnlockedLetters } from './getUnlockedLetters';

describe('queueLetterCoverage', () => {
  it('level 2 queues contain new letters Ы and Д', () => {
    for (let seed = 0; seed < 50; seed++) {
      const queues = buildInitialQueues(2, seed);
      const unlocked = getUnlockedLetters(2);
      expect(assertCurriculumCoverage(queues, unlocked, 2)).toBe(true);
      expect(getMissingLetters(queues, ['Ы', 'Д'])).toEqual([]);
    }
  });

  it('getNewLettersForLevel returns delta', () => {
    expect(getNewLettersForLevel(2, getUnlockedLetters(2))).toEqual(['Ы', 'Д']);
  });
});
