import { describe, expect, it } from 'vitest';
import { playgroundCellSizePx } from './playgroundFit';

describe('playgroundCellSizePx', () => {
  it('shrinks cells for large grids', () => {
    expect(playgroundCellSizePx(27, 27)).toBeLessThan(52);
    expect(playgroundCellSizePx(15, 15)).toBeGreaterThan(20);
  });

  it('caps at 52 for small grids', () => {
    expect(playgroundCellSizePx(7, 7)).toBe(52);
  });
});
