import type { MazeGrid } from '../maze/types';
import type { Position } from '../../types';

export function getFloorCells(grid: MazeGrid): Position[] {
  const cells: Position[] = [];
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    if (!row) continue;
    for (let x = 0; x < row.length; x++) {
      if (row[x] === 'floor') cells.push({ x, y });
    }
  }
  return cells;
}
