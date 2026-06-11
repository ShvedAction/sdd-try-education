import { describe, expect, it } from 'vitest';
import { getMinPathLength } from './getMinPathLength';

describe('getMinPathLength', () => {
  it('scales with level', () => {
    expect(getMinPathLength(1)).toBe(14);
    expect(getMinPathLength(3)).toBe(18);
  });
});
