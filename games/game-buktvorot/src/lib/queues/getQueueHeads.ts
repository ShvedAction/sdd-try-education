import type { Direction, DirectionQueues } from '../../types';

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

/** Returns single-letter heads for direction hints UI. */
export function getQueueHeads(queues: DirectionQueues): Record<Direction, string> {
  return Object.fromEntries(
    DIRECTIONS.map((d) => [d, queues[d][0] ?? '']),
  ) as Record<Direction, string>;
}
