import { CURRICULUM_ORDER } from './curriculumOrder';

const MAX_LETTERS = CURRICULUM_ORDER.length;

export function getUnlockedLetterCount(level: number): number {
  if (level < 1) return 4;
  return Math.min(4 + (level - 1) * 2, MAX_LETTERS);
}

export function getUnlockedLetters(level: number): string[] {
  const count = getUnlockedLetterCount(level);
  return CURRICULUM_ORDER.slice(0, count);
}

export function getRefillPool(level: number): string[] {
  return getUnlockedLetters(level);
}
