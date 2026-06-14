import { describe, expect, it } from 'vitest';
import { toCellKey } from '../cells/cellKey';
import { shortestPathCells } from '../maze/hasPath';
import { embedSegmentsOnPath } from './embedSegmentsOnPath';
import { generateLevel } from './generateLevel';
import { SPACE_CHAR } from '../locale/ru/curriculum';

function pathChars(level: ReturnType<typeof generateLevel>): string[] {
  const path = shortestPathCells(level.grid, level.start, level.finish)!;
  return path.map((c) => level.cellLabels.get(toCellKey(c))!);
}

function analyzeLevel(levelNum: number, seeds: number) {
  let withPlan = 0;
  let multiSeg = 0;
  let withSpaceOnPath = 0;
  let anchoredAtStart = 0;

  for (let seed = 0; seed < seeds; seed++) {
    const level = generateLevel(levelNum, seed);
    if (!level.pathLetterPlan) continue;
    withPlan++;

    const plan = level.pathLetterPlan;
    if (plan.segments.length > 1) multiSeg++;
    if (plan.segments[0]?.startIndex === 0) anchoredAtStart++;

    const path = shortestPathCells(level.grid, level.start, level.finish)!;
    const fixed = embedSegmentsOnPath(path, plan);
    const chars = pathChars(level);
    if (chars.includes(SPACE_CHAR)) withSpaceOnPath++;
    for (const [key, ch] of fixed) {
      expect(level.cellLabels.get(key)).toBe(ch);
    }
  }

  return { withPlan, multiSeg, withSpaceOnPath, anchoredAtStart, seeds };
}

describe('generateLevel path embedding analysis', () => {
  it('embeds plan for most L1 seeds', () => {
    const stats = analyzeLevel(1, 100);
    expect(stats.withPlan).toBeGreaterThan(85);
    expect(stats.anchoredAtStart).toBe(stats.withPlan);
  });

  it('uses multiple segments and spaces on L1', () => {
    const stats = analyzeLevel(1, 100);
    expect(stats.multiSeg).toBeGreaterThan(70);
    expect(stats.withSpaceOnPath).toBeGreaterThan(70);
  });

  it('distributes segments beyond path start', () => {
    let foundLater = false;
    for (let seed = 0; seed < 50; seed++) {
      const level = generateLevel(1, seed);
      const plan = level.pathLetterPlan;
      if (!plan || plan.segments.length < 2) continue;
      if (plan.segments[1]!.startIndex > 4) {
        foundLater = true;
        break;
      }
    }
    expect(foundLater).toBe(true);
  });
});
