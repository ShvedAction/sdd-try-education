import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import { hashLevelSeed } from '../cells/hashLevelSeed';
import { labelMazeCells, LabelingFailedError } from '../cells/labelMazeCells';
import { DEFAULT_LOCALE, getLocaleBundle, type LocaleId } from '../locale/bundle';
import { deriveLevelSeed } from '../maze/deriveLevelSeed';
import { generateMaze } from '../maze/generateMaze';
import { shortestPathCells } from '../maze/hasPath';
import { getMazeGridSize } from '../maze/getMazeGridSize';
import { getMinPathLength } from '../maze/getMinPathLength';
import { createSeededRandom } from '../maze/prng';
import type { GeneratedMaze } from '../maze/types';
import { pickPathLetterPlan } from '../vocabulary/pickPathLetterPlan';
import type { PathLetterPlan } from '../vocabulary/types';
import { embedSegmentsOnPath } from './embedSegmentsOnPath';

export const MAX_LABEL_RETRIES = 20;
export const MAX_MAZE_RETRIES = 5;
export const MAX_PATH_PLAN_RETRIES = 24;

export interface GeneratedLevel extends GeneratedMaze {
  cellLabels: ReadonlyMap<string, string>;
  pathLetterPlan?: PathLetterPlan;
}

export class LevelGenerationError extends Error {
  constructor(level: number) {
    super(`generateLevel failed for level ${level}`);
    this.name = 'LevelGenerationError';
  }
}

function tryLabelMaze(
  maze: GeneratedMaze,
  unlocked: string[],
  levelSeed: number,
  fixedLabels?: ReadonlyMap<string, string>,
): ReadonlyMap<string, string> | null {
  for (let tryL = 0; tryL < MAX_LABEL_RETRIES; tryL++) {
    const labelSeed = hashLevelSeed(levelSeed, 'label', tryL);
    try {
      return labelMazeCells(maze.grid, unlocked, labelSeed, fixedLabels);
    } catch (error) {
      if (!(error instanceof LabelingFailedError)) throw error;
    }
  }
  return null;
}

export function generateLevel(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
  locale: LocaleId = DEFAULT_LOCALE,
): GeneratedLevel {
  const bundle = getLocaleBundle(locale);
  const levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt;
  const unlocked = getUnlockedLetters(level, locale);
  const minPathLength = getMinPathLength(level);

  for (let tryM = 0; tryM < MAX_MAZE_RETRIES; tryM++) {
    const mazeSeed = hashLevelSeed(levelSeed, 'maze', tryM);
    const maze = generateMaze(mazeSeed, {
      minPathLength,
      size: getMazeGridSize(level),
    });

    const pathCells = shortestPathCells(maze.grid, maze.start, maze.finish);
    if (!pathCells) continue;

    for (let tryP = 0; tryP < MAX_PATH_PLAN_RETRIES; tryP++) {
      const planRng = createSeededRandom(hashLevelSeed(levelSeed, 'path-plan', tryM * 100 + tryP));
      const pathLetterPlan = pickPathLetterPlan(pathCells, level, bundle, planRng);
      if (!pathLetterPlan) continue;

      const fixedLabels = embedSegmentsOnPath(pathCells, pathLetterPlan);
      const cellLabels = tryLabelMaze(maze, unlocked, levelSeed, fixedLabels);
      if (cellLabels) {
        return { ...maze, cellLabels, pathLetterPlan };
      }
    }

    const fallbackLabels = tryLabelMaze(maze, unlocked, levelSeed);
    if (fallbackLabels) {
      return { ...maze, cellLabels: fallbackLabels };
    }
  }

  throw new LevelGenerationError(level);
}
