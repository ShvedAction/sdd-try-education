import { describe, expect, it } from 'vitest';
import type { MazeGrid } from '../types';
import type { Position } from '../../../types';
import { CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_START } from './coreLoopMaze';

function hasPath(grid: MazeGrid, start: Position, finish: Position): boolean {
  const visited = new Set<string>();
  const queue: Position[] = [start];

  while (queue.length > 0) {
    const pos = queue.shift()!;
    const key = `${pos.x},${pos.y}`;
    if (visited.has(key)) continue;
    visited.add(key);

    if (pos.x === finish.x && pos.y === finish.y) return true;

    const neighbors: Position[] = [
      { x: pos.x, y: pos.y - 1 },
      { x: pos.x, y: pos.y + 1 },
      { x: pos.x - 1, y: pos.y },
      { x: pos.x + 1, y: pos.y },
    ];

    for (const next of neighbors) {
      const row = grid[next.y];
      if (!row || row[next.x] !== 'floor') continue;
      queue.push(next);
    }
  }

  return false;
}

describe('coreLoopMaze fixture', () => {
  it('has path from start to finish', () => {
    expect(hasPath(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)).toBe(true);
  });

  it('start is not on finish', () => {
    expect(CORE_LOOP_START).not.toEqual(CORE_LOOP_FINISH);
  });
});
