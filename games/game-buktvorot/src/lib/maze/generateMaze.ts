import type { Position } from '../../types';
import { createSeededRandom } from './prng';
import { hasPath, shortestPathLength } from './hasPath';
import type { GeneratedMaze, MazeGenerationOptions, MazeGrid } from './types';

export const DEFAULT_MAZE_SIZE = 15;
export const MAX_GENERATION_RETRIES = 5;

const CARVE_DELTAS: Position[] = [
  { x: 0, y: -2 },
  { x: 2, y: 0 },
  { x: 0, y: 2 },
  { x: -2, y: 0 },
];

function carveGrid(seed: number, size: number): MazeGrid {
  const grid: MazeGrid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 'wall' as const),
  );
  const random = createSeededRandom(seed);
  const start: Position = { x: 1, y: 1 };
  grid[start.y]![start.x] = 'floor';

  const stack: Position[] = [start];

  while (stack.length > 0) {
    const current = stack[stack.length - 1]!;
    const candidates: { cell: Position; wall: Position }[] = [];

    for (const d of CARVE_DELTAS) {
      const cell = { x: current.x + d.x, y: current.y + d.y };
      const wall = { x: current.x + d.x / 2, y: current.y + d.y / 2 };
      if (cell.x <= 0 || cell.y <= 0 || cell.x >= size - 1 || cell.y >= size - 1) continue;
      if (grid[cell.y]![cell.x] === 'wall') {
        candidates.push({ cell, wall });
      }
    }

    if (candidates.length === 0) {
      stack.pop();
      continue;
    }

    const pick = candidates[Math.floor(random() * candidates.length)]!;
    grid[pick.wall.y]![pick.wall.x] = 'floor';
    grid[pick.cell.y]![pick.cell.x] = 'floor';
    stack.push(pick.cell);
  }

  return grid;
}

function resolveFinish(grid: MazeGrid, size: number): Position {
  const preferred = { x: size - 2, y: size - 2 };
  if (grid[preferred.y]?.[preferred.x] === 'floor') return preferred;

  for (let y = size - 2; y >= 1; y--) {
    for (let x = size - 2; x >= 1; x--) {
      if (grid[y]?.[x] === 'floor') return { x, y };
    }
  }

  return { x: 1, y: 1 };
}

function tryGenerate(seed: number, size: number, minPathLength: number): GeneratedMaze | null {
  const grid = carveGrid(seed, size);
  const start: Position = { x: 1, y: 1 };
  const finish = resolveFinish(grid, size);

  if (start.x === finish.x && start.y === finish.y) return null;

  const pathLen = shortestPathLength(grid, start, finish);
  if (pathLen === null || pathLen < minPathLength) return null;

  return { grid, start, finish, shortestPath: pathLen };
}

export function generateMaze(seed: number, options: MazeGenerationOptions = {}): GeneratedMaze {
  const size = options.size ?? DEFAULT_MAZE_SIZE;
  const minPathLength = options.minPathLength ?? 14;

  for (let attempt = 0; attempt < MAX_GENERATION_RETRIES; attempt++) {
    const result = tryGenerate(seed + attempt, size, minPathLength);
    if (result) return result;
  }

  throw new Error(
    `generateMaze failed after ${MAX_GENERATION_RETRIES} attempts (seed=${seed}, minPath=${minPathLength})`,
  );
}

export function isValidMaze(maze: GeneratedMaze, minPathLength: number): boolean {
  return (
    hasPath(maze.grid, maze.start, maze.finish) &&
    maze.shortestPath >= minPathLength &&
    (maze.start.x !== maze.finish.x || maze.start.y !== maze.finish.y)
  );
}
