import { getNeighborHighlightChars } from '../lib/cells/getNeighborLetters';
import { SPACE_CHAR } from '../lib/curriculum/curriculumOrder';
import type { MazeGrid } from '../lib/maze/types';
import type { Position } from '../types';

export function cellHighlightProps(
  grid: MazeGrid,
  position: Position,
  cellLabels: ReadonlyMap<string, string>,
) {
  const neighborHighlightChars = getNeighborHighlightChars(grid, position, cellLabels);
  return {
    cellLabels,
    neighborHighlightChars,
    highlightSpace: neighborHighlightChars.includes(SPACE_CHAR),
  };
}
