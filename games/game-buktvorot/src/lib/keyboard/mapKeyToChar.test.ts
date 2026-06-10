import { describe, expect, it } from 'vitest';
import { mapKeyToChar } from './mapKeyToChar';

describe('mapKeyToChar', () => {
  it('maps known keys', () => {
    expect(mapKeyToChar('KeyF')).toBe('Ф');
    expect(mapKeyToChar('KeyA')).toBe('А');
  });

  it('returns null for unknown keys', () => {
    expect(mapKeyToChar('KeyZ')).toBeNull();
  });
});
