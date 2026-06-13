import { generateLevel } from '../level/generateLevel';
import { emptyLevelSessionStats } from '../stats/levelSessionStats';
import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { MAX_LIVES } from './livesConfig';
import { levelStartMessage } from './messages';

export function createLevelContext(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
  status: GameStatus = 'playing',
  message?: string,
  highestUnlockedLevel?: number,
): GameMachineContext {
  const { grid, start, finish, cellLabels, shortestPath } = generateLevel(
    level,
    sessionSeed,
    retrySalt,
  );

  return {
    status,
    level,
    highestUnlockedLevel: highestUnlockedLevel ?? level,
    sessionSeed,
    retrySalt,
    lives: MAX_LIVES,
    position: { ...start },
    startPosition: { ...start },
    finishPosition: { ...finish },
    shortestPath,
    cellLabels,
    grid,
    stats: emptyLevelSessionStats(),
    message: message ?? levelStartMessage(level),
    lastPressedChar: null,
  };
}
