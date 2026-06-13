import { describe, expect, it } from 'vitest';
import { assertLabelingInvariant } from '../cells/assertLabelingInvariant';
import { generateLevel } from './generateLevel';

describe('generateLevel', () => {
  it('produces maze + labels for level 1', () => {
    const level = generateLevel(1, 42);
    expect(level.grid.length).toBe(15);
    expect(level.cellLabels.size).toBeGreaterThan(0);
    expect(assertLabelingInvariant(level.grid, level.cellLabels)).toBe(true);
  });

  it('grows grid size with level', () => {
    const l1 = generateLevel(1, 42);
    const l3 = generateLevel(3, 42);
    expect(l3.grid.length).toBeGreaterThan(l1.grid.length);
  });

  it('is deterministic for same inputs', () => {
    const a = generateLevel(2, 77, 0);
    const b = generateLevel(2, 77, 0);
    expect(a.grid).toEqual(b.grid);
    expect(a.cellLabels).toEqual(b.cellLabels);
  });
});
