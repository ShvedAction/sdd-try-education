import { CURRICULUM_ORDER } from './curriculumOrder';

const MAX_SYMBOLS = CURRICULUM_ORDER.length;

export function getUnlockedLetterCount(level: number): number {
  if (level < 1) return 5;
  return Math.min(5 + (level - 1) * 2, MAX_SYMBOLS);
}

export function getUnlockedLetters(level: number): string[] {
  const count = getUnlockedLetterCount(level);
  return CURRICULUM_ORDER.slice(0, count) as string[];
}

export function getRefillPool(level: number): string[] {
  return getUnlockedLetters(level);
}
