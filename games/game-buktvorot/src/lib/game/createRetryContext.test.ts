import { describe, expect, it } from 'vitest';
import { MAX_LIVES } from './livesConfig';
import { createLevelContext } from './createLevelContext';
import { createRetryContext } from './createRetryContext';
import { emptyLevelSessionStats } from '../stats/levelSessionStats';

describe('createRetryContext', () => {
  it('resets attempt without regenerating maze', () => {
    const level = createLevelContext(2, 42, 0, 'playing');
    const midAttempt = {
      ...level,
      status: 'lost' as const,
      lives: 0,
      position: { x: 5, y: 5 },
      stats: {
        ...emptyLevelSessionStats(),
        moves: 7,
        wrongKeys: 5,
      },
      lastPressedChar: 'Я',
    };

    const retried = createRetryContext(midAttempt);

    expect(retried.level).toBe(2);
    expect(retried.retrySalt).toBe(0);
    expect(retried.grid).toBe(level.grid);
    expect(retried.cellLabels).toBe(level.cellLabels);
    expect(retried.position).toEqual(level.startPosition);
    expect(retried.lives).toBe(MAX_LIVES);
    expect(retried.stats).toEqual(emptyLevelSessionStats());
  });
});
