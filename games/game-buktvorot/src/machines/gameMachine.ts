import { assign, setup } from 'xstate';
import { createInitialContext, DEFAULT_SESSION_SEED } from '../lib/game/createInitialContext';
import { createLevelContext } from '../lib/game/createLevelContext';
import { formatKeyFeedback } from '../lib/game/formatKeyFeedback';
import { isAtFinish } from '../lib/game/isAtFinish';
import { WIN_MESSAGE, levelStartMessage } from '../lib/game/messages';
import { resolveKeyPress } from '../lib/game/resolveKeyPress';
import { nextPosition } from '../lib/maze/collision';
import { LETTER_POOL, REFILL_SEQUENCES } from '../lib/maze/fixtures/coreLoopQueues';
import { applyShiftWithRefill } from '../lib/queues/shiftQueueWithRefill';
import type { Direction, DirectionQueues, GameStatus, Position, RefillCursors } from '../types';
import type { MazeGrid } from '../lib/maze/types';

export interface GameMachineContext {
  status: GameStatus;
  level: number;
  sessionSeed: number;
  retrySalt: number;
  lives: number;
  position: Position;
  finishPosition: Position;
  queues: DirectionQueues;
  refillCursors: RefillCursors;
  grid: MazeGrid;
  bumpDirection: Direction | null;
  message: string;
}

export type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };

export interface GameMachineInput {
  sessionSeed: number;
}

function evaluateKeyPress(context: GameMachineContext, char: string) {
  return resolveKeyPress(char, context.queues, context.position, context.grid);
}

function getMovePosition(context: GameMachineContext, char: string): Position | null {
  const result = evaluateKeyPress(context, char);
  if (result.type !== 'move' || !result.direction) return null;
  return nextPosition(context.position, result.direction);
}

function applySuccessfulMove(context: GameMachineContext, char: string) {
  const result = evaluateKeyPress(context, char);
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

export const gameMachine = setup({
  types: {
    context: {} as GameMachineContext,
    events: {} as GameMachineEvent,
    input: {} as GameMachineInput,
  },
  guards: {
    isMoveToFinish: ({ context, event }) => {
      if (event.type !== 'KEY_PRESSED') return false;
      const newPos = getMovePosition(context, event.char);
      return newPos !== null && isAtFinish(newPos, context.finishPosition);
    },
    isMoveNotFinish: ({ context, event }) => {
      if (event.type !== 'KEY_PRESSED') return false;
      const newPos = getMovePosition(context, event.char);
      return newPos !== null && !isAtFinish(newPos, context.finishPosition);
    },
    isBump: ({ context, event }) =>
      event.type === 'KEY_PRESSED' && evaluateKeyPress(context, event.char).type === 'bump',
    isWrong: ({ context, event }) =>
      event.type === 'KEY_PRESSED' && evaluateKeyPress(context, event.char).type === 'wrong',
    hasLivesAfterWrong: ({ context }) => context.lives > 0,
    hasBump: ({ context }) => context.bumpDirection !== null,
  },
}).createMachine({
  id: 'game',
  initial: 'idle',
  context: ({ input }) =>
    createInitialContext(
      input.sessionSeed ?? DEFAULT_SESSION_SEED,
      'idle',
      'Нажми «Старт» и печатай буквы направлений',
    ),
  states: {
    idle: {
      on: {
        START: {
          target: 'playing',
          actions: assign(({ context }) =>
            createLevelContext(
              1,
              context.sessionSeed,
              0,
              'playing',
              levelStartMessage(1),
            ),
          ),
        },
      },
    },
    playing: {
      on: {
        KEY_PRESSED: [
          {
            guard: 'isMoveToFinish',
            target: 'won',
            actions: assign(({ context, event }) => {
              if (event.type !== 'KEY_PRESSED') return {};
              return {
                ...applySuccessfulMove(context, event.char),
                status: 'won' as const,
                message: WIN_MESSAGE,
              };
            }),
          },
          {
            guard: 'isMoveNotFinish',
            actions: assign(({ context, event }) => {
              if (event.type !== 'KEY_PRESSED') return {};
              return applySuccessfulMove(context, event.char);
            }),
          },
          {
            guard: 'isBump',
            actions: assign(({ context, event }) => {
              if (event.type !== 'KEY_PRESSED') return {};
              const result = evaluateKeyPress(context, event.char);
              return {
                bumpDirection: result.direction ?? null,
                message: formatKeyFeedback(event.char, 'bump', result.direction),
              };
            }),
          },
          {
            guard: 'isWrong',
            actions: assign(({ context, event }) => ({
              lives: context.lives - 1,
              message:
                event.type === 'KEY_PRESSED'
                  ? formatKeyFeedback(event.char, 'wrong')
                  : 'Попробуй другую букву',
              status: 'inputBlocked' as const,
            })),
            target: 'inputBlocked',
          },
        ],
      },
      after: {
        300: {
          guard: 'hasBump',
          actions: assign({ bumpDirection: null }),
        },
      },
    },
    inputBlocked: {
      on: {
        KEY_PRESSED: {},
      },
      after: {
        1000: [
          {
            guard: 'hasLivesAfterWrong',
            target: 'playing',
            actions: assign({
              status: 'playing',
              message: 'Попробуй ещё',
            }),
          },
          {
            target: 'lost',
            actions: assign({
              status: 'lost',
              message: 'Не сдался — нажми «Попробовать снова»!',
            }),
          },
        ],
      },
    },
    won: {
      on: {
        KEY_PRESSED: {},
        NEXT_LEVEL: {
          target: 'playing',
          actions: assign(({ context }) => {
            const nextLevel = context.level + 1;
            return createLevelContext(
              nextLevel,
              context.sessionSeed,
              0,
              'playing',
              levelStartMessage(nextLevel),
            );
          }),
        },
      },
    },
    lost: {
      on: {
        RETRY: {
          target: 'playing',
          actions: assign(({ context }) =>
            createLevelContext(
              1,
              context.sessionSeed,
              context.retrySalt + 1,
              'playing',
              'Поехали снова!',
            ),
          ),
        },
      },
    },
  },
});
