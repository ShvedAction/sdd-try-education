import { buildInitialQueues } from '../curriculum/buildInitialQueues';
import { deriveLevelSeed } from '../maze/deriveLevelSeed';
import { generateMaze } from '../maze/generateMaze';
import { getMinPathLength } from '../maze/getMinPathLength';
import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { levelStartMessage } from './messages';

export function createLevelContext(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
  status: GameStatus = 'playing',
  message?: string,
): GameMachineContext {
  const levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt;
  const minPathLength = getMinPathLength(level);
  const { grid, start, finish } = generateMaze(levelSeed, { minPathLength });
  const queueSeed = levelSeed;
  const queues = buildInitialQueues(level, queueSeed);

  return {
    status,
    level,
    sessionSeed,
    retrySalt,
    lives: 3,
    position: { ...start },
    finishPosition: { ...finish },
    queues: {
      up: [...queues.up],
      down: [...queues.down],
      left: [...queues.left],
      right: [...queues.right],
    },
    refillCursors: { up: 0, down: 0, left: 0, right: 0 },
    grid,
    bumpDirection: null,
    message: message ?? levelStartMessage(level),
    lastPressedChar: null,
  };
}
