import type { Position } from '../../types';

export function isAtFinish(position: Position, finishPosition: Position): boolean {
  return position.x === finishPosition.x && position.y === finishPosition.y;
}

export const shouldWinAfterMove = isAtFinish;
