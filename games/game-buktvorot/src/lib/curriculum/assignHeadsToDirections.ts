import { createSeededRandom } from '../maze/prng';
import type { Direction, DirectionQueues } from '../../types';

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

function shuffleDirections(seed: number): Direction[] {
  const rng = createSeededRandom(seed);
  const order = [...DIRECTIONS];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function assignHeadsToDirections(
  heads: [string, string, string, string],
  seed: number,
): DirectionQueues {
  const order = shuffleDirections(seed);
  const queues: DirectionQueues = { up: [], down: [], left: [], right: [] };
  for (let i = 0; i < 4; i++) {
    queues[order[i]] = [heads[i]];
  }
  return queues;
}
