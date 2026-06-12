import { generateLevel } from '../level/generateLevel';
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
  const { grid, start, finish, cellLabels } = generateLevel(level, sessionSeed, retrySalt);

  return {
    status,
    level,
    sessionSeed,
    retrySalt,
    lives: 3,
    position: { ...start },
    finishPosition: { ...finish },
    cellLabels,
    grid,
    message: message ?? levelStartMessage(level),
    lastPressedChar: null,
  };
}
