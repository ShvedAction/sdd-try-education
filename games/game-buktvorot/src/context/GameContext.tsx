import { useMachine } from '@xstate/react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { getNeighborHighlightChars } from '../lib/cells/getNeighborLetters';
import { SPACE_CHAR } from '../lib/curriculum/curriculumOrder';
import { getUnlockedLetters } from '../lib/curriculum/getUnlockedLetters';
import { DEFAULT_SESSION_SEED } from '../lib/game/createInitialContext';
import { clearProgress, loadProgress, mergeUnlock, saveProgress } from '../lib/storage/progressStorage';
import { gameMachine } from '../machines/gameMachine';
import { mapKeyToChar } from '../lib/keyboard/mapKeyToChar';
import type { GameProps, GameContextValue, GameStatus } from '../types';

interface GameContextState extends GameContextValue {
  sendStart: () => void;
  sendRetry: () => void;
  sendNextLevel: () => void;
  sendResetProgress: () => void;
  dismissBootcamp: () => void;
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
  onComplete,
  seed,
}: GameProps & { children: ReactNode }) {
  const saved = loadProgress();
  const sessionSeed = seed ?? saved?.sessionSeed ?? DEFAULT_SESSION_SEED;
  const highestUnlockedLevel = saved?.highestUnlockedLevel ?? 1;
  const [state, send] = useMachine(gameMachine, {
    input: { sessionSeed, highestUnlockedLevel },
  });
  const [bootcampDismissed, setBootcampDismissed] = useState(false);
  const status = statusFromState(state);
  const acceptsKeys = state.matches('idle') || state.matches('playing');
  const completedLevelRef = useRef<number | null>(null);

  const neighborHighlightChars = getNeighborHighlightChars(
    state.context.grid,
    state.context.position,
    state.context.cellLabels,
  );
  const highlightSpace = neighborHighlightChars.includes(SPACE_CHAR);

  const showBootcamp =
    state.matches('playing') &&
    state.context.level === 1 &&
    !bootcampDismissed &&
    highlightSpace;

  useEffect(() => {
    onProgress?.({
      level: state.context.level,
      lives: state.context.lives,
    });
  }, [state.context.lives, state.context.level, onProgress]);

  const isWon = state.matches('won');
  const wonLevel = state.context.level;

  useEffect(() => {
    if (!isWon) {
      completedLevelRef.current = null;
      return;
    }
    if (completedLevelRef.current === wonLevel) return;
    completedLevelRef.current = wonLevel;
    saveProgress(mergeUnlock(loadProgress(), wonLevel, state.context.sessionSeed));
    onComplete?.({ completed: true, level: wonLevel });
  }, [isWon, wonLevel, onComplete, state.context.sessionSeed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (!acceptsKeys) return;
      const char = mapKeyToChar(e.code);
      if (!char) return;
      e.preventDefault();
      send({ type: 'KEY_PRESSED', char });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [send, acceptsKeys]);

  const value: GameContextState = {
    status,
    level: state.context.level,
    lives: state.context.lives,
    position: state.context.position,
    grid: state.context.grid,
    finishPosition: state.context.finishPosition,
    cellLabels: state.context.cellLabels,
    neighborHighlightChars,
    highlightSpace,
    stats: state.context.stats,
    shortestPath: state.context.shortestPath,
    message: state.context.message,
    lastPressedChar: state.context.lastPressedChar,
    unlockedLetters: getUnlockedLetters(state.context.level),
    showBootcamp,
    dismissBootcamp: () => setBootcampDismissed(true),
    sendStart: () => send({ type: 'START' }),
    sendRetry: () => send({ type: 'RETRY' }),
    sendNextLevel: () => send({ type: 'NEXT_LEVEL' }),
    sendResetProgress: () => {
      clearProgress();
      send({ type: 'RESET_PROGRESS' });
    },
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextState {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
