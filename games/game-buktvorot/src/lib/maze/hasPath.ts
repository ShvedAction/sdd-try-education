import type { Position } from '../../types';
import type { MazeGrid } from './types';

const DELTAS: Position[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

function key(p: Position): string {
  return `${p.x},${p.y}`;
}

function bfs(
  grid: MazeGrid,
  start: Position,
  finish: Position,
): { dist: number; parent: Map<string, Position> } | null {
  const startKey = key(start);
  const visited = new Set<string>([startKey]);
  const parent = new Map<string, Position>();
  const queue: { pos: Position; dist: number }[] = [{ pos: start, dist: 0 }];

  while (queue.length > 0) {
    const { pos, dist } = queue.shift()!;
    if (pos.x === finish.x && pos.y === finish.y) {
      return { dist, parent };
    }

    for (const d of DELTAS) {
      const next = { x: pos.x + d.x, y: pos.y + d.y };
      const row = grid[next.y];
      if (!row || row[next.x] !== 'floor') continue;
      const k = key(next);
      if (visited.has(k)) continue;
      visited.add(k);
      parent.set(k, pos);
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
  const result = bfs(grid, start, finish);
  return result?.dist ?? null;
}

export function shortestPathCells(
  grid: MazeGrid,
  start: Position,
  finish: Position,
): Position[] | null {
  const result = bfs(grid, start, finish);
  if (!result) return null;

  const path: Position[] = [];
  let current: Position | undefined = finish;
  while (current) {
    path.push(current);
    if (current.x === start.x && current.y === start.y) break;
    current = result.parent.get(key(current));
  }

  path.reverse();
  return path;
}
