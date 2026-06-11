import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { createLevelContext } from './createLevelContext';
import { levelStartMessage } from './messages';

export function createInitialContext(
  status: GameStatus = 'playing',
  message?: string,
): GameMachineContext {
  return createLevelContext(1, status, message ?? levelStartMessage(1));
}
