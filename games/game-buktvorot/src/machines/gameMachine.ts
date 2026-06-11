import { assign, setup } from 'xstate';
import { applyKeyPressOutcome } from '../lib/game/applyKeyPressOutcome';
import { createInitialContext, DEFAULT_SESSION_SEED } from '../lib/game/createInitialContext';
import { createLevelContext } from '../lib/game/createLevelContext';
import { levelStartMessage } from '../lib/game/messages';
import { isQueueHeadChar } from '../lib/styles/directionTokens';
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
  lastPressedChar: string | null;
}

export type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };

export interface GameMachineInput {
  sessionSeed: number;
}

function playingContextFromIdle(context: GameMachineContext) {
  return createLevelContext(
    1,
    context.sessionSeed,
    0,
    'playing',
    levelStartMessage(1),
  );
}

function resolveIdleKeyPress(context: GameMachineContext, char: string) {
  const playing = playingContextFromIdle(context);
  const base = { ...playing, lastPressedChar: char };
  if (!isQueueHeadChar(playing.queues, char)) {
    return { patch: base, state: 'playing' as const };
  }
  const outcome = applyKeyPressOutcome(playing, char);
  return { patch: { ...base, ...outcome.patch }, state: outcome.state };
}

function resolvePlayingKeyPress(context: GameMachineContext, char: string) {
  const outcome = applyKeyPressOutcome(context, char);
  return {
    patch: { ...outcome.patch, lastPressedChar: char },
    state: outcome.state,
  };
}

export const gameMachine = setup({
  types: {
    context: {} as GameMachineContext,
    events: {} as GameMachineEvent,
    input: {} as GameMachineInput,
  },
  guards: {
    idleKeyToWon: ({ context, event }) =>
      event.type === 'KEY_PRESSED' && resolveIdleKeyPress(context, event.char).state === 'won',
    idleKeyToBlocked: ({ context, event }) =>
      event.type === 'KEY_PRESSED' &&
      resolveIdleKeyPress(context, event.char).state === 'inputBlocked',
    idleKeyToPlaying: ({ context, event }) =>
      event.type === 'KEY_PRESSED' &&
      resolveIdleKeyPress(context, event.char).state === 'playing',
    playingKeyToWon: ({ context, event }) =>
      event.type === 'KEY_PRESSED' &&
      resolvePlayingKeyPress(context, event.char).state === 'won',
    playingKeyToBlocked: ({ context, event }) =>
      event.type === 'KEY_PRESSED' &&
      resolvePlayingKeyPress(context, event.char).state === 'inputBlocked',
    playingKeyToPlaying: ({ context, event }) =>
      event.type === 'KEY_PRESSED' &&
      resolvePlayingKeyPress(context, event.char).state === 'playing',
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
      'Нажми «Старт» или подсвеченную букву на клавиатуре',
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
        KEY_PRESSED: [
          {
            guard: 'idleKeyToWon',
            target: 'won',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED' ? resolveIdleKeyPress(context, event.char).patch : {},
            ),
          },
          {
            guard: 'idleKeyToBlocked',
            target: 'inputBlocked',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED' ? resolveIdleKeyPress(context, event.char).patch : {},
            ),
          },
          {
            guard: 'idleKeyToPlaying',
            target: 'playing',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED' ? resolveIdleKeyPress(context, event.char).patch : {},
            ),
          },
        ],
      },
    },
    playing: {
      on: {
        KEY_PRESSED: [
          {
            guard: 'playingKeyToWon',
            target: 'won',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED'
                ? resolvePlayingKeyPress(context, event.char).patch
                : {},
            ),
          },
          {
            guard: 'playingKeyToBlocked',
            target: 'inputBlocked',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED'
                ? resolvePlayingKeyPress(context, event.char).patch
                : {},
            ),
          },
          {
            guard: 'playingKeyToPlaying',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED'
                ? resolvePlayingKeyPress(context, event.char).patch
                : {},
            ),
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
              lastPressedChar: null,
            }),
          },
          {
            target: 'lost',
            actions: assign({
              status: 'lost',
              message: 'Не сдался — нажми «Попробовать снова»!',
              lastPressedChar: null,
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
