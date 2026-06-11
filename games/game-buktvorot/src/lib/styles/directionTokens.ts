import type { Direction, DirectionQueues } from '../../types';

export const DIRECTION_COLORS: Record<Direction, string> = {
  up: 'var(--dir-up)',
  down: 'var(--dir-down)',
  left: 'var(--dir-left)',
  right: 'var(--dir-right)',
};

export function getDirectionForHeadChar(
  char: string,
  hints: DirectionQueues,
): Direction | null {
  if (char === hints.up[0]) return 'up';
  if (char === hints.down[0]) return 'down';
  if (char === hints.left[0]) return 'left';
  if (char === hints.right[0]) return 'right';
  return null;
}

export function getQueueHeadChars(queues: DirectionQueues): string[] {
  return [queues.up[0], queues.down[0], queues.left[0], queues.right[0]];
}

export function isQueueHeadChar(queues: DirectionQueues, char: string): boolean {
  return getQueueHeadChars(queues).includes(char);
}
