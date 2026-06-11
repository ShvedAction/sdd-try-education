import { describe, expect, it } from 'vitest';
import { deriveLevelSeed } from './deriveLevelSeed';
import { generateMaze, isValidMaze } from './generateMaze';
import { getMinPathLength } from './getMinPathLength';

describe('generateMaze', () => {
  it('is deterministic for same seed', () => {
    const a = generateMaze(12345, { minPathLength: 10 });
    const b = generateMaze(12345, { minPathLength: 10 });
    expect(a.grid).toEqual(b.grid);
    expect(a.start).toEqual(b.start);
    expect(a.finish).toEqual(b.finish);
  });

  it('start and finish differ', () => {
    const maze = generateMaze(99, { minPathLength: 8 });
    expect(maze.start).not.toEqual(maze.finish);
  });

  it('meets min path length', () => {
    const minPath = 14;
    const maze = generateMaze(42, { minPathLength: minPath });
    expect(isValidMaze(maze, minPath)).toBe(true);
    expect(maze.shortestPath).toBeGreaterThanOrEqual(minPath);
  });

  it('passes for 100 random seeds', () => {
    for (let i = 0; i < 100; i++) {
      const minPath = getMinPathLength(1);
      const maze = generateMaze(i * 7919, { minPathLength: minPath });
      expect(isValidMaze(maze, minPath)).toBe(true);
    }
  });

  it('works with deriveLevelSeed', () => {
    const seed = deriveLevelSeed(42, 2);
    const minPath = getMinPathLength(2);
    const maze = generateMaze(seed, { minPathLength: minPath });
    expect(maze.shortestPath).toBeGreaterThanOrEqual(minPath);
  });
});
