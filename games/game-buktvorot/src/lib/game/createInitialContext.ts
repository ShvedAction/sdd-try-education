import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { generateLevel } from '../level/generateLevel';
import { levelStartMessage } from './messages';

export const DEFAULT_SESSION_SEED = 42;

export function createInitialContext(
  sessionSeed: number = DEFAULT_SESSION_SEED,
  status: GameStatus = 'playing',
  message?: string,
): GameMachineContext {
  const { grid, start, finish, cellLabels } = generateLevel(1, sessionSeed, 0);

  return {
    status,
    level: 1,
    sessionSeed,
    retrySalt: 0,
    lives: 3,
    position: { ...start },
    finishPosition: { ...finish },
    cellLabels,
    grid,
    message:
      message ??
      (status === 'idle'
        ? 'Нажми «Старт» или букву на соседней клетке'
        : levelStartMessage(1)),
    lastPressedChar: null,
  };
}
