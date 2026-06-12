import { canMove } from '../maze/collision';
import type { MazeGrid } from '../maze/types';
import type { Direction, DirectionQueues, Position } from '../../types';

export type ResolveKeyPressType = 'move' | 'bump' | 'wrong' | 'ignore';

export interface ResolveKeyPressResult {
  type: ResolveKeyPressType;
  direction?: Direction;
}

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

/** @deprecated Spec 001 queue model — use `resolveCellKeyPress` (spec 013). */
export function resolveKeyPress(
  char: string,
  queues: DirectionQueues,
  position: Position,
  grid: MazeGrid,
  allowedLetters?: ReadonlySet<string>,
): ResolveKeyPressResult {
  if (!char) return { type: 'ignore' };

  if (allowedLetters && !allowedLetters.has(char)) {
    return { type: 'wrong' };
  }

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
