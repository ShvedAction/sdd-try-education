import type { LexiconEntry } from '../../vocabulary/types';

/** RU lexicon for shortest-path embedding — morphemes first, then words. */
export const RU_LEXICON: readonly LexiconEntry[] = [
  // L1 — 2-char morphemes / syllables (О А Л В ␠)
  { text: 'ОВ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ВО', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ЛО', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ОЛ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ЛА', tier: 'morpheme', minLevel: 1, tags: ['suffix'] },
  { text: 'АЛ', tier: 'morpheme', minLevel: 1, tags: ['suffix'] },
  { text: 'ВА', tier: 'morpheme', minLevel: 1 },
  { text: 'АВ', tier: 'morpheme', minLevel: 1 },
  { text: 'ЛВ', tier: 'morpheme', minLevel: 1 },
  { text: 'ВЛ', tier: 'morpheme', minLevel: 1 },
  // L1 — 3–4 char
  { text: 'ВОЛ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ЛОВ', tier: 'morpheme', minLevel: 1, tags: ['root'] },
  { text: 'ВАЛ', tier: 'morpheme', minLevel: 1 },
  { text: 'ОВА', tier: 'morpheme', minLevel: 1 },
  { text: 'ОВАЛ', tier: 'word', minLevel: 1 },
  // L2
  { text: 'ДО', tier: 'morpheme', minLevel: 2 },
  { text: 'ЛЫ', tier: 'morpheme', minLevel: 2 },
  { text: 'ВОД', tier: 'morpheme', minLevel: 2 },
  { text: 'ВОДА', tier: 'word', minLevel: 2 },
  { text: 'ДОЛ', tier: 'word', minLevel: 2 },
  { text: 'ВЫ', tier: 'word', minLevel: 2 },
  { text: 'ДА', tier: 'morpheme', minLevel: 2 },
  // L3
  { text: 'ЖА', tier: 'morpheme', minLevel: 3 },
  { text: 'ЖАР', tier: 'word', minLevel: 3 },
  { text: 'ФО', tier: 'morpheme', minLevel: 3 },
  // L4+
  { text: 'ПАР', tier: 'word', minLevel: 4 },
  { text: 'РОВ', tier: 'word', minLevel: 4 },
  { text: 'ПРО', tier: 'morpheme', minLevel: 4, tags: ['prefix'] },
  { text: 'ПАРК', tier: 'word', minLevel: 5 },
  { text: 'ГОЛ', tier: 'morpheme', minLevel: 5 },
  { text: 'ГОРА', tier: 'word', minLevel: 5 },
  { text: 'РОК', tier: 'word', minLevel: 5 },
  { text: 'ШАР', tier: 'word', minLevel: 6 },
  { text: 'РУКА', tier: 'word', minLevel: 6 },
];
