import type { GameMachineContext } from '../../machines/gameMachine';
import { MAX_LIVES } from './livesConfig';
import { emptyLevelSessionStats } from '../stats/levelSessionStats';

export function createRetryContext(
  context: GameMachineContext,
  message = 'Поехали снова!',
): GameMachineContext {
  return {
    ...context,
    status: 'playing',
    position: { ...context.startPosition },
    lives: MAX_LIVES,
    stats: emptyLevelSessionStats(),
    lastPressedChar: null,
    message,
  };
}
