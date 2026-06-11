import { describe, expect, it } from 'vitest';
import { MAPPED_RUSSIAN_LETTERS, YCUKEN_LAYOUT, mapKeyToChar } from './ycukenLayout';

describe('ycukenLayout', () => {
  it('maps every layout key code to its label', () => {
    for (const key of YCUKEN_LAYOUT) {
      expect(mapKeyToChar(key.code)).toBe(key.label);
    }
  });

  it('covers all mapped Russian letters', () => {
    const labels = new Set(YCUKEN_LAYOUT.map((k) => k.label));
    for (const letter of MAPPED_RUSSIAN_LETTERS) {
      expect(labels.has(letter)).toBe(true);
    }
  });

  it('has unique codes and labels', () => {
    const codes = YCUKEN_LAYOUT.map((k) => k.code);
    const labels = YCUKEN_LAYOUT.map((k) => k.label);
    expect(new Set(codes).size).toBe(codes.length);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
