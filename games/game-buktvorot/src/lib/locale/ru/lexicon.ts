import type { LexiconEntry } from '../../vocabulary/types';

/** Starter RU lexicon for path embedding — extend as levels grow. */
export const RU_LEXICON: readonly LexiconEntry[] = [
  { text: 'ВОЛ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ЛОВ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ВАЛ', tier: 'morpheme', minLevel: 1 },
  { text: 'ОВА', tier: 'morpheme', minLevel: 1 },
  { text: 'ОВАЛ', tier: 'word', minLevel: 1 },
  { text: 'ВОД', tier: 'morpheme', minLevel: 2 },
  { text: 'ВОДА', tier: 'word', minLevel: 2 },
  { text: 'ДОЛ', tier: 'word', minLevel: 2 },
  { text: 'ВЫ', tier: 'word', minLevel: 2 },
  { text: 'ЖАР', tier: 'word', minLevel: 3 },
  { text: 'ПАР', tier: 'word', minLevel: 4 },
  { text: 'РОВ', tier: 'word', minLevel: 4 },
  { text: 'ПАРК', tier: 'word', minLevel: 5 },
  { text: 'ГОЛ', tier: 'morpheme', minLevel: 5 },
  { text: 'ГОРА', tier: 'word', minLevel: 5 },
  { text: 'РОК', tier: 'word', minLevel: 5 },
  { text: 'ШАР', tier: 'word', minLevel: 6 },
  { text: 'РУКА', tier: 'word', minLevel: 6 },
];
