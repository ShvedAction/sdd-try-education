export const MAX_LIVES = 5;
export const STREAK_FOR_LIFE = 5;

export function applyStreakLifeBonus(
  lives: number,
  correctStreak: number,
): { lives: number; streak: number } {
  if (correctStreak >= STREAK_FOR_LIFE && lives < MAX_LIVES) {
    return { lives: lives + 1, streak: 0 };
  }
  return { lives, streak: correctStreak };
}
