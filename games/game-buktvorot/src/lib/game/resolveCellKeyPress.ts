import type { MazeGrid } from '../maze/types';
import type { Position } from '../../types';
import { getFloorNeighbors } from '../cells/getFloorNeighbors';
import { toCellKey } from '../cells/cellKey';

export type ResolveCellKeyPressType = 'move' | 'wrong' | 'ignore';

export interface ResolveCellKeyPressResult {
  type: ResolveCellKeyPressType;
  target?: Position;
}

export function resolveCellKeyPress(
  char: string,
  position: Position,
  grid: MazeGrid,
  cellLabels: ReadonlyMap<string, string>,
  allowedLetters?: ReadonlySet<string>,
): ResolveCellKeyPressResult {
  if (!char) return { type: 'ignore' };

  if (allowedLetters && !allowedLetters.has(char)) {
    return { type: 'wrong' };
  }

  const matches = getFloorNeighbors(grid, position).filter(
    (neighbor) => cellLabels.get(toCellKey(neighbor)) === char,
  );

  if (matches.length === 1) {
    return { type: 'move', target: matches[0] };
  }

  return { type: 'wrong' };
}
