import { mazeLevelConfig } from './mazeLevelConfig';

export type MazeGridSizeConfig = {
  base: number;
  perLevel: number;
  cap: number;
};

export function getMazeGridSize(
  level: number,
  gridSize: MazeGridSizeConfig = mazeLevelConfig.gridSize,
): number {
  const raw = Math.min(
    gridSize.base + (level - 1) * gridSize.perLevel,
    gridSize.cap,
  );
  return raw % 2 === 0 ? raw + 1 : raw;
}
