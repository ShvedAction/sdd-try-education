import type { MazeGrid } from './types';

/** Scaffold placeholder — procedural generator in specs/001-procedural-maze */
export function generateMaze(_seed: number, size = 15): MazeGrid {
  const grid: MazeGrid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 'wall' as const),
  );

  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 1; x < size - 1; x += 1) {
      grid[y]![x] = 'floor';
    }
  }

  return grid;
}
