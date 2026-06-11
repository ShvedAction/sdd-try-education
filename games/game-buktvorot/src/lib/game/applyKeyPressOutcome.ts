import type { GameMachineContext } from '../../machines/gameMachine';
import { isAtFinish } from './isAtFinish';
import { formatKeyFeedback } from './formatKeyFeedback';
import { resolveKeyPress } from './resolveKeyPress';
import { WIN_MESSAGE } from './messages';
import { nextPosition } from '../maze/collision';
import { LETTER_POOL, REFILL_SEQUENCES } from '../maze/fixtures/coreLoopQueues';
import { applyShiftWithRefill } from '../queues/shiftQueueWithRefill';

export type KeyPressOutcomeState = 'playing' | 'inputBlocked' | 'won';

export interface KeyPressOutcome {
  patch: Partial<GameMachineContext>;
  state: KeyPressOutcomeState;
}

function applySuccessfulMove(context: GameMachineContext, char: string) {
  const result = resolveKeyPress(char, context.queues, context.position, context.grid);
  if (result.type !== 'move' || !result.direction) return {};
  const { queues, refillCursors } = applyShiftWithRefill(
    context.queues,
    context.refillCursors,
    result.direction,
    REFILL_SEQUENCES,
    LETTER_POOL,
  );
  return {
    position: nextPosition(context.position, result.direction),
    queues,
    refillCursors,
    bumpDirection: null,
    message: formatKeyFeedback(char, 'move', result.direction),
  };
}

export function applyKeyPressOutcome(
  context: GameMachineContext,
  char: string,
): KeyPressOutcome {
  const result = resolveKeyPress(char, context.queues, context.position, context.grid);

  if (result.type === 'move' && result.direction) {
    const newPos = nextPosition(context.position, result.direction);
    const movePatch = applySuccessfulMove(context, char);
    if (isAtFinish(newPos, context.finishPosition)) {
      return {
        state: 'won',
        patch: {
          ...movePatch,
          status: 'won',
          message: WIN_MESSAGE,
        },
      };
    }
    return { state: 'playing', patch: movePatch };
  }

  if (result.type === 'bump') {
    return {
      state: 'playing',
      patch: {
        bumpDirection: result.direction ?? null,
        message: formatKeyFeedback(char, 'bump', result.direction),
      },
    };
  }

  return {
    state: 'inputBlocked',
    patch: {
      lives: context.lives - 1,
      message: formatKeyFeedback(char, 'wrong'),
      status: 'inputBlocked',
    },
  };
}
