import type { Position } from '../../types';

export type Cell = 'wall' | 'floor';

export type MazeGrid = Cell[][];

export interface MazeGenerationOptions {
  size?: number;
  minPathLength?: number;
}

export interface GeneratedMaze {
  grid: MazeGrid;
  start: Position;
  finish: Position;
  shortestPath: number;
}
