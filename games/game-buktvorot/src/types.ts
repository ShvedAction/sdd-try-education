import type { MazeGrid } from './lib/maze/types';
import type { LevelSessionStats } from './lib/stats/levelSessionStats';
import type { LocaleId } from './lib/locale/types';

export type Direction = 'up' | 'down' | 'left' | 'right';

export type GameStatus = 'idle' | 'playing' | 'inputBlocked' | 'won' | 'lost';

export interface Position {
  x: number;
  y: number;
}

export interface DirectionQueues {
  up: string[];
  down: string[];
  left: string[];
  right: string[];
}

export interface RefillCursors {
  up: number;
  down: number;
  left: number;
  right: number;
}

export interface GameProgress {
  level: number;
  lives: number;
}

export interface GameResult {
  completed: boolean;
  level: number;
}

export interface GameProps {
  locale?: LocaleId;
  difficulty?: 'easy' | 'normal' | 'hard';
  seed?: number;
  onProgress?: (progress: GameProgress) => void;
  onComplete?: (result: GameResult) => void;
}

export interface GameContextValue {
  status: GameStatus;
  level: number;
  lives: number;
  position: Position;
  grid: MazeGrid;
  finishPosition: Position;
  cellLabels: ReadonlyMap<string, string>;
  neighborHighlightChars: string[];
  highlightSpace: boolean;
  stats: LevelSessionStats;
  shortestPath: number;
  message: string;
  lastPressedChar: string | null;
  unlockedLetters: string[];
  showBootcamp?: boolean;
}
