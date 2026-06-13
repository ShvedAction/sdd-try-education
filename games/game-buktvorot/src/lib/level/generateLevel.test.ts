import { describe, expect, it } from 'vitest';
import { assertLabelingInvariant } from '../cells/assertLabelingInvariant';
import { shortestPathCells } from '../maze/hasPath';
import { embedSegmentsOnPath } from './embedSegmentsOnPath';
import { generateLevel } from './generateLevel';

describe('generateLevel', () => {
  it('produces maze + labels for level 1', () => {
    const level = generateLevel(1, 42);
    expect(level.grid.length).toBe(15);
    expect(level.cellLabels.size).toBeGreaterThan(0);
    expect(assertLabelingInvariant(level.grid, level.cellLabels)).toBe(true);
  });

  it('embeds path letter plan on level 1', () => {
    const level = generateLevel(1, 42);
    expect(level.pathLetterPlan).toBeDefined();
    expect(level.pathLetterPlan!.segments.length).toBeGreaterThan(0);

    const path = shortestPathCells(level.grid, level.start, level.finish)!;
    const fixed = embedSegmentsOnPath(path, level.pathLetterPlan!);
    for (const [key, char] of fixed) {
      expect(level.cellLabels.get(key)).toBe(char);
    }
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
    expect(a.pathLetterPlan).toEqual(b.pathLetterPlan);
  });
});
