import type { MazeGrid } from '../maze/types';
import type { Position } from '../../types';
import { getFloorNeighbors } from './getFloorNeighbors';
import { toCellKey } from './cellKey';

export interface NeighborLetter {
  position: Position;
  char: string;
}

export function getNeighborLetters(
  grid: MazeGrid,
  position: Position,
  cellLabels: ReadonlyMap<string, string>,
): NeighborLetter[] {
  return getFloorNeighbors(grid, position)
    .map((neighbor) => ({
      position: neighbor,
      char: cellLabels.get(toCellKey(neighbor)) ?? '',
    }))
    .filter((entry) => entry.char.length > 0);
}

export function getNeighborHighlightChars(
  grid: MazeGrid,
  position: Position,
  cellLabels: ReadonlyMap<string, string>,
): string[] {
  const chars = getNeighborLetters(grid, position, cellLabels).map((entry) => entry.char);
  return [...new Set(chars)];
}
