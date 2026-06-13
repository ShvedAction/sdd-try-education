import { describe, expect, it } from 'vitest';
import { MAX_LIVES, STREAK_FOR_LIFE, applyStreakLifeBonus } from './livesConfig';

describe('applyStreakLifeBonus', () => {
  it('grants +1 life at streak milestone', () => {
    expect(applyStreakLifeBonus(3, STREAK_FOR_LIFE)).toEqual({ lives: 4, streak: 0 });
  });

  it('does not exceed MAX_LIVES', () => {
    expect(applyStreakLifeBonus(MAX_LIVES, STREAK_FOR_LIFE)).toEqual({
      lives: MAX_LIVES,
      streak: STREAK_FOR_LIFE,
    });
  });

  it('keeps streak below milestone', () => {
    expect(applyStreakLifeBonus(4, 3)).toEqual({ lives: 4, streak: 3 });
  });
});
