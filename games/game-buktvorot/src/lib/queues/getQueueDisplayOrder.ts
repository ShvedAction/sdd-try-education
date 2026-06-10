import type { Direction } from '../../types';

/**
 * Display order for ControlMap: head letter closest to cross center (PRD mock).
 */
export function getQueueDisplayOrder(direction: Direction, queue: string[]): string[] {
  switch (direction) {
    case 'up':
      return [...queue].reverse();
    case 'left':
      return [...queue].reverse();
    case 'down':
    case 'right':
      return queue;
  }
}
