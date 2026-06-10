import { assign, setup } from 'xstate';
import type { DirectionQueues, GameStatus } from '../types';

export interface GameMachineContext {
  status: GameStatus;
  lives: number;
  queues: DirectionQueues;
  message: string;
}

export type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'INPUT_UNBLOCKED' };

const INITIAL_QUEUES: DirectionQueues = {
  up: ['Ф', 'В', 'Ф'],
  down: ['Д', 'Ж', 'Д'],
  left: ['Ы', 'П', 'Р'],
  right: ['А', 'О', 'Л'],
};

export const gameMachine = setup({
  types: {
    context: {} as GameMachineContext,
    events: {} as GameMachineEvent,
  },
}).createMachine({
  id: 'game',
  initial: 'idle',
  context: {
    status: 'idle',
    lives: 3,
    queues: INITIAL_QUEUES,
    message: 'Нажми «Старт» и печатай буквы направлений',
  },
  states: {
    idle: {
      on: {
        START: {
          target: 'playing',
          actions: assign({
            status: 'playing',
            message: 'Печатай буквы, чтобы двигаться',
          }),
        },
      },
    },
    playing: {
      on: {
        KEY_PRESSED: {
          // Game rules implemented in specs/001-core-movement
          actions: assign({
            message: ({ event }) => `Получена буква: ${event.char} (логика в spec)`,
          }),
        },
      },
    },
    inputBlocked: {
      after: {
        1000: {
          target: 'playing',
          actions: assign({ status: 'playing', message: 'Попробуй ещё' }),
        },
      },
    },
    won: { type: 'final' },
    lost: {
      on: {
        RETRY: {
          target: 'playing',
          actions: assign({
            lives: 3,
            status: 'playing',
            queues: INITIAL_QUEUES,
            message: 'Поехали снова!',
          }),
        },
      },
    },
  },
});
