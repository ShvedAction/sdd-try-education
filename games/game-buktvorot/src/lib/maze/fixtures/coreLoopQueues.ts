import type { Direction, DirectionQueues } from '../../../types';

export const INITIAL_QUEUES: DirectionQueues = {
  up: ['Ф', 'В', 'Ф'],
  down: ['Д', 'Ж', 'Д'],
  left: ['Ы', 'П', 'Р'],
  right: ['А', 'О', 'Л'],
};

/** Per-direction refill sequences (letters chosen to avoid cross-queue conflicts). */
export const REFILL_SEQUENCES: Record<Direction, string[]> = {
  up: ['Е', 'И', 'К', 'М', 'Е', 'И'],
  down: ['Н', 'С', 'Т', 'У', 'Н', 'С'],
  left: ['Ч', 'Г', 'З', 'Й', 'Ч', 'Г'],
  right: ['Х', 'Ц', 'Ш', 'Щ', 'Х', 'Ц'],
};

/** Fallback pool when sequence has no valid letter at current state. */
export const LETTER_POOL: string[] = [
  'Е', 'И', 'К', 'М', 'Н', 'С', 'Т', 'У', 'Ч', 'Г', 'З', 'Й', 'Х', 'Ц', 'Ш', 'Щ',
];
