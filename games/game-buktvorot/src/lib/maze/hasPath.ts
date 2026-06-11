import type { Position } from '../../types';
import type { MazeGrid } from './types';

const DELTAS: Position[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

function bfs(
  grid: MazeGrid,
  start: Position,
  finish: Position,
): number | null {
  const key = (p: Position) => `${p.x},${p.y}`;
  const visited = new Set<string>([key(start)]);
  const queue: { pos: Position; dist: number }[] = [{ pos: start, dist: 0 }];

  while (queue.length > 0) {
    const { pos, dist } = queue.shift()!;
    if (pos.x === finish.x && pos.y === finish.y) return dist;

    for (const d of DELTAS) {
      const next = { x: pos.x + d.x, y: pos.y + d.y };
      const row = grid[next.y];
      if (!row || row[next.x] !== 'floor') continue;
      const k = key(next);
      if (visited.has(k)) continue;
      visited.add(k);
      queue.push({ pos: next, dist: dist + 1 });
    }
  }

  return null;
}

export function hasPath(grid: MazeGrid, start: Position, finish: Position): boolean {
  return bfs(grid, start, finish) !== null;
}

export function shortestPathLength(
  grid: MazeGrid,
  start: Position,
  finish: Position,
): number | null {
  return bfs(grid, start, finish);
}
