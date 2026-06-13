import { describe, expect, it } from 'vitest';
import {
  accuracy,
  emptyLevelSessionStats,
  excessSteps,
  formatAccuracyPercent,
} from './levelSessionStats';

describe('levelSessionStats', () => {
  it('empty stats have 100% accuracy', () => {
    expect(accuracy(emptyLevelSessionStats())).toBe(1);
    expect(formatAccuracyPercent(emptyLevelSessionStats())).toBe('100%');
  });

  it('computes accuracy and excess steps', () => {
    const stats = {
      ...emptyLevelSessionStats(),
      moves: 12,
      correctKeys: 8,
      wrongKeys: 2,
    };
    expect(accuracy(stats)).toBeCloseTo(0.8);
    expect(excessSteps(stats, 10)).toBe(2);
  });
});
