import type { LexiconEntry } from '../vocabulary/types';

export type LocaleId = 'ru';

export interface LocaleBundle {
  id: LocaleId;
  curriculumOrder: readonly string[];
  lexicon: readonly LexiconEntry[];
  mapKeyToChar: (code: string) => string | null;
}

export const DEFAULT_LOCALE: LocaleId = 'ru';

export const LOCALE_IDS = ['ru'] as const satisfies readonly LocaleId[];
