import type { MazeGrid } from '../maze/types';
import { createSeededRandom } from '../maze/prng';
import { assertLabelingInvariant } from './assertLabelingInvariant';
import { getFloorCells } from './getFloorCells';
import { getFloorNeighbors } from './getFloorNeighbors';
import { toCellKey } from './cellKey';

export class LabelingFailedError extends Error {
  constructor() {
    super('labelMazeCells failed');
    this.name = 'LabelingFailedError';
  }
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = result[i]!;
    result[i] = result[j]!;
    result[j] = tmp;
  }
  return result;
}

const LABEL_ATTEMPTS = 64;

function labelMazeCellsOnce(
  grid: MazeGrid,
  unlocked: readonly string[],
  labelSeed: number,
  fixedLabels?: ReadonlyMap<string, string>,
): ReadonlyMap<string, string> {
  const rng = createSeededRandom(labelSeed);
  const pool = [...unlocked];
  const labels = new Map<string, string>(fixedLabels);
  const freeCells = getFloorCells(grid).filter((cell) => !labels.has(toCellKey(cell)));
  const order = shuffle(freeCells, rng);

  for (const cell of order) {
    const neighbors = getFloorNeighbors(grid, cell);
    const blocked = new Set<string>();

    for (const neighbor of neighbors) {
      const letter = labels.get(toCellKey(neighbor));
      if (letter !== undefined) blocked.add(letter);

      for (const cousin of getFloorNeighbors(grid, neighbor)) {
        if (cousin.x === cell.x && cousin.y === cell.y) continue;
        const cousinLetter = labels.get(toCellKey(cousin));
        if (cousinLetter !== undefined) blocked.add(cousinLetter);
      }
    }

    const candidates = pool.filter((char) => !blocked.has(char));
    if (candidates.length === 0) throw new LabelingFailedError();

    const pick = candidates[Math.floor(rng() * candidates.length)]!;
    labels.set(toCellKey(cell), pick);
  }

  if (!assertLabelingInvariant(grid, labels)) {
    throw new LabelingFailedError();
  }

  return labels;
}

export function labelMazeCells(
  grid: MazeGrid,
  unlocked: readonly string[],
  labelSeed: number,
  fixedLabels?: ReadonlyMap<string, string>,
): ReadonlyMap<string, string> {
  if (unlocked.length === 0) throw new LabelingFailedError();

  for (let attempt = 0; attempt < LABEL_ATTEMPTS; attempt++) {
    try {
      return labelMazeCellsOnce(grid, unlocked, labelSeed + attempt * 9973, fixedLabels);
    } catch (error) {
      if (error instanceof LabelingFailedError && attempt < LABEL_ATTEMPTS - 1) continue;
      throw error;
    }
  }

  throw new LabelingFailedError();
}
