import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { generateLevel } from '../level/generateLevel';
import { emptyLevelSessionStats } from '../stats/levelSessionStats';
import { MAX_LIVES } from './livesConfig';
import { levelStartMessage } from './messages';

export const DEFAULT_SESSION_SEED = 42;

export function createInitialContext(
  sessionSeed: number = DEFAULT_SESSION_SEED,
  status: GameStatus = 'playing',
  message?: string,
): GameMachineContext {
  const { grid, start, finish, cellLabels, shortestPath } = generateLevel(1, sessionSeed, 0);

  return {
    status,
    level: 1,
    sessionSeed,
    retrySalt: 0,
    lives: MAX_LIVES,
    position: { ...start },
    startPosition: { ...start },
    finishPosition: { ...finish },
    shortestPath,
    cellLabels,
    grid,
    stats: emptyLevelSessionStats(),
    message:
      message ??
      (status === 'idle'
        ? 'Нажми «Старт» или букву на соседней клетке'
        : levelStartMessage(1)),
    lastPressedChar: null,
  };
}
