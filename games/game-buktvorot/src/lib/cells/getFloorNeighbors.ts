import type { MazeGrid } from '../maze/types';
import type { Position } from '../../types';

const NEIGHBOR_DELTAS: Position[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

export function getFloorNeighbors(grid: MazeGrid, position: Position): Position[] {
  const neighbors: Position[] = [];
  for (const delta of NEIGHBOR_DELTAS) {
    const next = { x: position.x + delta.x, y: position.y + delta.y };
    const row = grid[next.y];
    if (row?.[next.x] === 'floor') neighbors.push(next);
  }
  return neighbors;
}
