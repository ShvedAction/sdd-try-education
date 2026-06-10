import { useMachine } from '@xstate/react';
import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { gameMachine } from '../machines/gameMachine';
import { mapKeyToChar } from '../lib/keyboard/mapKeyToChar';
import type { GameProps, GameContextValue, GameStatus } from '../types';

interface GameContextState extends GameContextValue {
  sendStart: () => void;
  sendRetry: () => void;
}

const GameContext = createContext<GameContextState | null>(null);

function statusFromState(state: ReturnType<typeof useMachine<typeof gameMachine>>[0]): GameStatus {
  if (state.matches('idle')) return 'idle';
  if (state.matches('inputBlocked')) return 'inputBlocked';
  if (state.matches('lost')) return 'lost';
  if (state.matches('won')) return 'won';
  return 'playing';
}

export function GameProvider({
  children,
  onProgress,
}: GameProps & { children: ReactNode }) {
  const [state, send] = useMachine(gameMachine);
  const status = statusFromState(state);
  const isPlaying = state.matches('playing');

  useEffect(() => {
    onProgress?.({ level: 1, lives: state.context.lives });
  }, [state.context.lives, onProgress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (!isPlaying) return;
      console.log('e.code', e.code);
      const char = mapKeyToChar(e.code);
      if (!char) return;
      e.preventDefault();
      send({ type: 'KEY_PRESSED', char });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [send, isPlaying]);

  const value: GameContextState = {
    status,
    lives: state.context.lives,
    position: state.context.position,
    queues: state.context.queues,
    hints: state.context.queues,
    bumpDirection: state.context.bumpDirection,
    message: state.context.message,
    sendStart: () => send({ type: 'START' }),
    sendRetry: () => send({ type: 'RETRY' }),
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextState {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
