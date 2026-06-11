import { describe, expect, it } from 'vitest';
import { createSeededRandom } from './prng';

describe('createSeededRandom', () => {
  it('is deterministic for same seed', () => {
    const a = createSeededRandom(42);
    const b = createSeededRandom(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('differs for different seeds', () => {
    const a = createSeededRandom(1);
    const b = createSeededRandom(2);
    expect(a()).not.toBe(b());
  });
});
