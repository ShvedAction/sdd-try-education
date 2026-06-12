import type { MazeGrid } from '../maze/types';
import { getFloorCells } from './getFloorCells';
import { getFloorNeighbors } from './getFloorNeighbors';
import { toCellKey } from './cellKey';

export function assertLabelingInvariant(
  grid: MazeGrid,
  cellLabels: ReadonlyMap<string, string>,
): boolean {
  for (const cell of getFloorCells(grid)) {
    const neighbors = getFloorNeighbors(grid, cell);
    const letters = neighbors.map((n) => cellLabels.get(toCellKey(n))).filter(Boolean) as string[];
    const unique = new Set(letters);
    if (unique.size !== letters.length) return false;
  }
  return true;
}
