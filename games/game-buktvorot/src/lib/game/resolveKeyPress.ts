import { canMove } from '../maze/collision';
import type { MazeGrid } from '../maze/types';
import type { Direction, DirectionQueues, Position } from '../../types';

export type ResolveKeyPressType = 'move' | 'bump' | 'wrong' | 'ignore';

export interface ResolveKeyPressResult {
  type: ResolveKeyPressType;
  direction?: Direction;
}

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

export function resolveKeyPress(
  char: string,
  queues: DirectionQueues,
  position: Position,
  grid: MazeGrid,
): ResolveKeyPressResult {
  if (!char) return { type: 'ignore' };

  let matchedDirection: Direction | undefined;
  for (const direction of DIRECTIONS) {
    if (queues[direction][0] === char) {
      matchedDirection = direction;
      break;
    }
  }

  if (!matchedDirection) {
    return { type: 'wrong' };
  }

  if (canMove(grid, position, matchedDirection)) {
    return { type: 'move', direction: matchedDirection };
  }

  return { type: 'bump', direction: matchedDirection };
}
