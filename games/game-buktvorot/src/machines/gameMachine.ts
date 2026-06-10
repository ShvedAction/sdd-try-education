import { assign, setup } from 'xstate';
import { createInitialContext } from '../lib/game/createInitialContext';
import { formatKeyFeedback } from '../lib/game/formatKeyFeedback';
import { resolveKeyPress } from '../lib/game/resolveKeyPress';
import { nextPosition } from '../lib/maze/collision';
import { LETTER_POOL, REFILL_SEQUENCES } from '../lib/maze/fixtures/coreLoopQueues';
import { applyShiftWithRefill } from '../lib/queues/shiftQueueWithRefill';
import type { Direction, DirectionQueues, GameStatus, Position, RefillCursors } from '../types';
import type { MazeGrid } from '../lib/maze/types';

export interface GameMachineContext {
  status: GameStatus;
  lives: number;
  position: Position;
  queues: DirectionQueues;
  refillCursors: RefillCursors;
  grid: MazeGrid;
  bumpDirection: Direction | null;
  message: string;
}

export type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' };

function evaluateKeyPress(context: GameMachineContext, char: string) {
  return resolveKeyPress(char, context.queues, context.position, context.grid);
}

export const gameMachine = setup({
  types: {
    context: {} as GameMachineContext,
    events: {} as GameMachineEvent,
  },
  guards: {
    isMove: ({ context, event }) =>
      event.type === 'KEY_PRESSED' && evaluateKeyPress(context, event.char).type === 'move',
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
  context: {
    ...createInitialContext('idle', 'Нажми «Старт» и печатай буквы направлений'),
  },
  states: {
    idle: {
      on: {
        START: {
          target: 'playing',
          actions: assign(() => createInitialContext('playing')),
        },
      },
    },
    playing: {
      on: {
        KEY_PRESSED: [
          {
            guard: 'isMove',
            actions: assign(({ context, event }) => {
              if (event.type !== 'KEY_PRESSED') return {};
              const result = evaluateKeyPress(context, event.char);
              if (!result.direction) return {};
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
                message: formatKeyFeedback(event.char, 'move', result.direction),
              };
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
    won: { type: 'final' },
    lost: {
      on: {
        RETRY: {
          target: 'playing',
          actions: assign(() =>
            createInitialContext('playing', 'Поехали снова!'),
          ),
        },
      },
    },
  },
});
