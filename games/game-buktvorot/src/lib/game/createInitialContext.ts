import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';
import { createLevelContext } from './createLevelContext';
import { levelStartMessage } from './messages';

export const DEFAULT_SESSION_SEED = 42;

export function createInitialContext(
  sessionSeed: number = DEFAULT_SESSION_SEED,
  status: GameStatus = 'playing',
  message?: string,
): GameMachineContext {
  return createLevelContext(
    1,
    sessionSeed,
    0,
    status,
    message ?? (status === 'idle' ? 'Нажми «Старт» и печатай буквы направлений' : levelStartMessage(1)),
  );
}
