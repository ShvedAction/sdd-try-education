import type { Direction, DirectionQueues } from '../../types';

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

export function getLettersInOtherQueues(
  queues: DirectionQueues,
  direction: Direction,
): Set<string> {
  const letters = new Set<string>();
  for (const d of DIRECTIONS) {
    if (d === direction) continue;
    for (const letter of queues[d]) {
      letters.add(letter);
    }
  }
  return letters;
}

export function canAppendLetter(
  queues: DirectionQueues,
  direction: Direction,
  letter: string,
): boolean {
  return !getLettersInOtherQueues(queues, direction).has(letter);
}

export function assertUniqueHeads(queues: DirectionQueues): boolean {
  const heads = DIRECTIONS.map((d) => queues[d][0]).filter(Boolean);
  return new Set(heads).size === heads.length;
}
