import type { MazeGrid } from './types';
import type { Direction, Position } from '../../types';

const DELTA: Record<Direction, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function nextPosition(pos: Position, direction: Direction): Position {
  const d = DELTA[direction];
  return { x: pos.x + d.x, y: pos.y + d.y };
}

export function canMove(grid: MazeGrid, pos: Position, direction: Direction): boolean {
  const next = nextPosition(pos, direction);
  const row = grid[next.y];
  if (!row) return false;
  return row[next.x] === 'floor';
}
