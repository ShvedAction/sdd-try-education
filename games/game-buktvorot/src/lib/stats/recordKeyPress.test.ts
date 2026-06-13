import { describe, expect, it } from 'vitest';
import { emptyLevelSessionStats } from './levelSessionStats';
import { recordCorrectKeyPress, recordWrongKeyPress } from './recordKeyPress';

describe('recordKeyPress', () => {
  it('records correct key with streak', () => {
    const stats = recordCorrectKeyPress(emptyLevelSessionStats(), 'А', 100);
    expect(stats.moves).toBe(1);
    expect(stats.correctKeys).toBe(1);
    expect(stats.correctStreak).toBe(1);
    expect(stats.typedLog).toHaveLength(1);
    expect(stats.typedLog[0]?.correct).toBe(true);
  });

  it('resets streak on wrong key', () => {
    let stats = recordCorrectKeyPress(emptyLevelSessionStats(), 'А', 1);
    stats = recordCorrectKeyPress(stats, 'Л', 2);
    stats = recordWrongKeyPress(stats, 'Я', 3);
    expect(stats.wrongKeys).toBe(1);
    expect(stats.correctStreak).toBe(0);
    expect(stats.moves).toBe(2);
  });
});
