import { describe, expect, it } from 'vitest';
import { isSegmentCompatibleWithPool } from './filterByPool';

describe('filterByPool', () => {
  it('checks all chars in pool', () => {
    const pool = new Set(['О', 'А', 'Л', 'В', ' ']);
    expect(isSegmentCompatibleWithPool('ВОЛ', pool)).toBe(true);
    expect(isSegmentCompatibleWithPool('ЖАР', pool)).toBe(false);
  });
});
