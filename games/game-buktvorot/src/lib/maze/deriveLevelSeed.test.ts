import { describe, expect, it } from 'vitest';
import { deriveLevelSeed } from './deriveLevelSeed';

describe('deriveLevelSeed', () => {
  it('is deterministic', () => {
    expect(deriveLevelSeed(42, 1)).toBe(deriveLevelSeed(42, 1));
  });

  it('differs by level', () => {
    expect(deriveLevelSeed(42, 1)).not.toBe(deriveLevelSeed(42, 2));
  });
});
