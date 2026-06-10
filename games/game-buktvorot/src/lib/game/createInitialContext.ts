import { CORE_LOOP_MAZE, CORE_LOOP_START } from '../maze/fixtures/coreLoopMaze';
import { INITIAL_QUEUES } from '../maze/fixtures/coreLoopQueues';
import type { GameMachineContext } from '../../machines/gameMachine';
import type { GameStatus } from '../../types';

export function createInitialContext(
  status: GameStatus = 'playing',
  message = 'Печатай буквы, чтобы двигаться',
): GameMachineContext {
  return {
    status,
    lives: 3,
    position: { ...CORE_LOOP_START },
    queues: {
      up: [...INITIAL_QUEUES.up],
      down: [...INITIAL_QUEUES.down],
      left: [...INITIAL_QUEUES.left],
      right: [...INITIAL_QUEUES.right],
    },
    refillCursors: { up: 0, down: 0, left: 0, right: 0 },
    grid: CORE_LOOP_MAZE,
    bumpDirection: null,
    message,
  };
}
