import { describe, expect, it } from 'vitest';
import type { Direction } from '../../types';
import { assertUniqueHeads } from '../queues/crossQueueRule';
import { applyShiftWithRefill } from '../queues/shiftQueueWithRefill';
import { assertAllLettersRepresented, assertCurriculumCoverage } from './queueLetterCoverage';
import { getUnlockedLetters } from './getUnlockedLetters';
import { buildInitialQueues } from './buildInitialQueues';

const EMPTY_SEQUENCES: Record<Direction, string[]> = {
  up: [],
  down: [],
  left: [],
  right: [],
};

describe('buildInitialQueues', () => {
  it('level 1 uses only ОАЛВ and space from pool', () => {
    const queues = buildInitialQueues(1, 42);
    const allowed = new Set(getUnlockedLetters(1));
    for (const dir of ['up', 'down', 'left', 'right'] as const) {
      for (const letter of queues[dir]) {
        expect(allowed.has(letter)).toBe(true);
      }
    }
    expect(assertUniqueHeads(queues)).toBe(true);
  });

  it('is deterministic for same level and seed', () => {
    const a = buildInitialQueues(3, 100);
    const b = buildInitialQueues(3, 100);
    expect(a).toEqual(b);
  });

  it('passes unique heads for levels 1..16', () => {
    for (let level = 1; level <= 16; level++) {
      const queues = buildInitialQueues(level, level * 17);
      expect(assertUniqueHeads(queues)).toBe(true);
      const unlocked = getUnlockedLetters(level);
      expect(assertCurriculumCoverage(queues, unlocked, level)).toBe(true);
      if (unlocked.length <= 12) {
        expect(assertAllLettersRepresented(queues, unlocked)).toBe(true);
      }
      for (const dir of ['up', 'down', 'left', 'right'] as const) {
        for (const letter of queues[dir]) {
          expect(unlocked.includes(letter)).toBe(true);
        }
      }
    }
  });

  it('supports 100 seeds at level 1', () => {
    for (let seed = 0; seed < 100; seed++) {
      expect(() => buildInitialQueues(1, seed)).not.toThrow();
    }
  });

  it('refill after 20 shifts at level 1 keeps INV-001', () => {
    let queues = buildInitialQueues(1, 7);
    let cursors = { up: 0, down: 0, left: 0, right: 0 };
    const dirs = ['up', 'down', 'left', 'right'] as const;

    for (let i = 0; i < 20; i++) {
      const dir = dirs[i % 4];
      const result = applyShiftWithRefill(queues, cursors, dir, EMPTY_SEQUENCES, getUnlockedLetters(1));
      queues = result.queues;
      cursors = result.refillCursors;
      expect(assertUniqueHeads(queues)).toBe(true);
    }
  });
});
