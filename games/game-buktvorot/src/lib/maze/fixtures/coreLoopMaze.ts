import type { MazeGrid } from '../types';
import type { Position } from '../../../types';

/** Fixed 7×7 maze for spec 001-core-loop. */
export const CORE_LOOP_MAZE: MazeGrid = [
  ['wall', 'wall', 'wall', 'wall', 'wall', 'wall', 'wall'],
  ['wall', 'floor', 'floor', 'floor', 'floor', 'floor', 'wall'],
  ['wall', 'wall', 'floor', 'wall', 'wall', 'floor', 'wall'],
  ['wall', 'floor', 'floor', 'floor', 'wall', 'floor', 'wall'],
  ['wall', 'wall', 'wall', 'floor', 'floor', 'floor', 'wall'],
  ['wall', 'floor', 'floor', 'floor', 'floor', 'floor', 'wall'],
  ['wall', 'wall', 'wall', 'wall', 'wall', 'wall', 'wall'],
];

export const CORE_LOOP_START: Position = { x: 1, y: 1 };

export const CORE_LOOP_FINISH: Position = { x: 5, y: 5 };
