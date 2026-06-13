import { assign, setup } from 'xstate';
import { applyKeyPressOutcome } from '../lib/game/applyKeyPressOutcome';
import { createInitialContext, DEFAULT_SESSION_SEED } from '../lib/game/createInitialContext';
import { createLevelContext } from '../lib/game/createLevelContext';
import { createRetryContext } from '../lib/game/createRetryContext';
import { levelStartMessage } from '../lib/game/messages';
import type { LevelSessionStats } from '../lib/stats/levelSessionStats';
import type { GameStatus, Position } from '../types';
import type { MazeGrid } from '../lib/maze/types';

export interface GameMachineContext {
  status: GameStatus;
  level: number;
  highestUnlockedLevel: number;
  sessionSeed: number;
  retrySalt: number;
  lives: number;
  position: Position;
  startPosition: Position;
  finishPosition: Position;
  shortestPath: number;
  cellLabels: ReadonlyMap<string, string>;
  grid: MazeGrid;
  stats: LevelSessionStats;
  message: string;
  lastPressedChar: string | null;
}

export type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' }
  | { type: 'RESET_PROGRESS' };

export interface GameMachineInput {
  sessionSeed: number;
  highestUnlockedLevel?: number;
}

function startLevel(context: GameMachineContext): number {
  return context.highestUnlockedLevel;
}

function withUnlockOnWin(
  context: GameMachineContext,
  patch: Partial<GameMachineContext>,
): Partial<GameMachineContext> {
  const completedLevel = patch.level ?? context.level;
  return {
    ...patch,
    highestUnlockedLevel: Math.max(context.highestUnlockedLevel, completedLevel + 1),
  };
}

function playingContextFromIdle(context: GameMachineContext) {
  const level = startLevel(context);
  return createLevelContext(
    level,
    context.sessionSeed,
    0,
    'playing',
    levelStartMessage(level),
    context.highestUnlockedLevel,
  );
}

function resolveIdleKeyPress(context: GameMachineContext, char: string) {
  const playing = playingContextFromIdle(context);
  const base = { ...playing, lastPressedChar: char };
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
  },
}).createMachine({
  id: 'game',
  initial: 'idle',
  context: ({ input }) =>
    createInitialContext(
      input.sessionSeed ?? DEFAULT_SESSION_SEED,
      input.highestUnlockedLevel ?? 1,
      'idle',
      'Нажми «Старт» или букву на соседней клетке',
    ),
  states: {
    idle: {
      on: {
        START: {
          target: 'playing',
          actions: assign(({ context }) => {
            const level = startLevel(context);
            return createLevelContext(
              level,
              context.sessionSeed,
              0,
              'playing',
              levelStartMessage(level),
              context.highestUnlockedLevel,
            );
          }),
        },
        KEY_PRESSED: [
          {
            guard: 'idleKeyToWon',
            target: 'won',
            actions: assign(({ context, event }) =>
              event.type === 'KEY_PRESSED'
                ? withUnlockOnWin(context, resolveIdleKeyPress(context, event.char).patch)
                : {},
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
                ? withUnlockOnWin(
                    context,
                    resolvePlayingKeyPress(context, event.char).patch,
                  )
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
              context.highestUnlockedLevel,
            );
          }),
        },
      },
    },
    lost: {
      on: {
        RETRY: {
          target: 'playing',
          actions: assign(({ context }) => createRetryContext(context)),
        },
      },
    },
  },
  on: {
    RESET_PROGRESS: {
      target: '.idle',
      actions: assign(({ context }) =>
        createInitialContext(
          context.sessionSeed,
          1,
          'idle',
          'Нажми «Старт» или букву на соседней клетке',
        ),
      ),
    },
  },
});
