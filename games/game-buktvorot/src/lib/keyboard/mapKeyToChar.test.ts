import { describe, expect, it } from 'vitest';
import { INITIAL_QUEUES, LETTER_POOL, REFILL_SEQUENCES } from '../maze/fixtures/coreLoopQueues';
import { mapKeyToChar, MAPPED_RUSSIAN_LETTERS } from './mapKeyToChar';

describe('mapKeyToChar', () => {
  it('maps home row (ЙЦУКЕН positions)', () => {
    expect(mapKeyToChar('KeyA')).toBe('Ф');
    expect(mapKeyToChar('KeyF')).toBe('А');
    expect(mapKeyToChar('KeyS')).toBe('Ы');
    expect(mapKeyToChar('KeyD')).toBe('В');
  });

  it('maps letters used in initial queues', () => {
    const codes: Record<string, string> = {
      KeyA: 'Ф',
      KeyD: 'В',
      KeyL: 'Д',
      Semicolon: 'Ж',
      KeyS: 'Ы',
      KeyG: 'П',
      KeyH: 'Р',
      KeyF: 'А',
      KeyJ: 'О',
      KeyK: 'Л', // K, не L
    };
    for (const [code, letter] of Object.entries(codes)) {
      expect(mapKeyToChar(code)).toBe(letter);
    }
  });

  it('maps all letters from refill pool and sequences', () => {
    const allLetters = new Set<string>([
      ...LETTER_POOL,
      ...Object.values(REFILL_SEQUENCES).flat(),
      ...Object.values(INITIAL_QUEUES).flat(),
    ]);

    for (const letter of allLetters) {
      const mapped = MAPPED_RUSSIAN_LETTERS.includes(letter);
      expect(mapped, `letter "${letter}" should be reachable from keyboard`).toBe(true);
    }
  });

  it('covers 33 Russian letters (Ё + alphabet)', () => {
    expect(MAPPED_RUSSIAN_LETTERS).toHaveLength(33);
    expect(MAPPED_RUSSIAN_LETTERS).toContain('Ё');
    expect(MAPPED_RUSSIAN_LETTERS).toContain('Й');
    expect(MAPPED_RUSSIAN_LETTERS).toContain('Ю');
  });

  it('maps spacebar to space character', () => {
    expect(mapKeyToChar('Space')).toBe(' ');
  });

  it('returns null for unknown keys', () => {
    expect(mapKeyToChar('KeyZ')).toBe('Я');
    expect(mapKeyToChar('Digit1')).toBeNull();
  });
});
