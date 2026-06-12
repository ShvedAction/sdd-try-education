import { describe, expect, it } from 'vitest';
import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import { generateMaze } from '../maze/generateMaze';
import { assertLabelingInvariant } from './assertLabelingInvariant';
import { labelMazeCells } from './labelMazeCells';
import { toCellKey } from './cellKey';

describe('labelMazeCells', () => {
  it('is deterministic', () => {
    const maze = generateMaze(42, { minPathLength: 14 });
    const unlocked = getUnlockedLetters(1);
    const a = labelMazeCells(maze.grid, unlocked, 7);
    const b = labelMazeCells(maze.grid, unlocked, 7);
    expect(a).toEqual(b);
  });

  it('labels every floor cell from unlocked pool', () => {
    const maze = generateMaze(99, { minPathLength: 14 });
    const unlocked = getUnlockedLetters(2);
    const labels = labelMazeCells(maze.grid, unlocked, 3);
    const pool = new Set(unlocked);

    for (let y = 0; y < maze.grid.length; y++) {
      for (let x = 0; x < (maze.grid[y]?.length ?? 0); x++) {
        if (maze.grid[y]?.[x] === 'floor') {
          const char = labels.get(toCellKey({ x, y }));
          expect(char).toBeDefined();
          expect(pool.has(char!)).toBe(true);
        } else {
          expect(labels.has(toCellKey({ x, y }))).toBe(false);
        }
      }
    }
  });

  it('satisfies INV-013 for 100 seeds at level 1', () => {
    const unlocked = getUnlockedLetters(1);
    for (let seed = 0; seed < 100; seed++) {
      const maze = generateMaze(seed + 1000, { minPathLength: 14 });
      const labels = labelMazeCells(maze.grid, unlocked, seed);
      expect(assertLabelingInvariant(maze.grid, labels)).toBe(true);
    }
  });
});
