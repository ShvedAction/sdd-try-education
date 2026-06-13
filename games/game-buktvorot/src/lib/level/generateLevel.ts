import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import { hashLevelSeed } from '../cells/hashLevelSeed';
import { labelMazeCells, LabelingFailedError } from '../cells/labelMazeCells';
import { deriveLevelSeed } from '../maze/deriveLevelSeed';
import { generateMaze } from '../maze/generateMaze';
import { getMazeGridSize } from '../maze/getMazeGridSize';
import { getMinPathLength } from '../maze/getMinPathLength';
import type { GeneratedMaze } from '../maze/types';

export const MAX_LABEL_RETRIES = 20;
export const MAX_MAZE_RETRIES = 5;

export interface GeneratedLevel extends GeneratedMaze {
  cellLabels: ReadonlyMap<string, string>;
}

export class LevelGenerationError extends Error {
  constructor(level: number) {
    super(`generateLevel failed for level ${level}`);
    this.name = 'LevelGenerationError';
  }
}

export function generateLevel(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
): GeneratedLevel {
  const levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt;
  const unlocked = getUnlockedLetters(level);
  const minPathLength = getMinPathLength(level);

  for (let tryM = 0; tryM < MAX_MAZE_RETRIES; tryM++) {
    const mazeSeed = hashLevelSeed(levelSeed, 'maze', tryM);
    const maze = generateMaze(mazeSeed, {
      minPathLength,
      size: getMazeGridSize(level),
    });

    for (let tryL = 0; tryL < MAX_LABEL_RETRIES; tryL++) {
      const labelSeed = hashLevelSeed(levelSeed, 'label', tryL);
      try {
        const cellLabels = labelMazeCells(maze.grid, unlocked, labelSeed);
        return { ...maze, cellLabels };
      } catch (error) {
        if (!(error instanceof LabelingFailedError)) throw error;
      }
    }
  }

  throw new LevelGenerationError(level);
}
