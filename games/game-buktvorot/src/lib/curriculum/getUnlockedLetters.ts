import { DEFAULT_LOCALE, getLocaleBundle, type LocaleId } from '../locale/bundle';

export function getUnlockedLetterCount(level: number, locale: LocaleId = DEFAULT_LOCALE): number {
  const { curriculumOrder } = getLocaleBundle(locale);
  if (level < 1) return 5;
  return Math.min(5 + (level - 1) * 2, curriculumOrder.length);
}

export function getUnlockedLetters(level: number, locale: LocaleId = DEFAULT_LOCALE): string[] {
  const { curriculumOrder } = getLocaleBundle(locale);
  const count = getUnlockedLetterCount(level, locale);
  return curriculumOrder.slice(0, count) as string[];
}

export function getRefillPool(level: number, locale: LocaleId = DEFAULT_LOCALE): string[] {
  return getUnlockedLetters(level, locale);
}
