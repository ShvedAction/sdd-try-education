# Data model: 008-session-stats

## Context extensions

```typescript
import type { LevelSessionStats } from '../lib/stats/levelSessionStats';

// GameMachineContext (additions)
interface GameMachineContext {
  startPosition: Position;
  shortestPath: number;
  stats: LevelSessionStats;
  // lives: number — still 0..MAX_LIVES
}
```

## LevelSessionStats

```typescript
export interface TypedEntry {
  char: string;
  correct: boolean;
  atMs: number;
}

export interface LevelSessionStats {
  moves: number;
  correctKeys: number;
  wrongKeys: number;
  correctStreak: number;
  typedLog: readonly TypedEntry[];
}

export function emptyLevelSessionStats(): LevelSessionStats;
export function accuracy(stats: LevelSessionStats): number; // 0..1, 1 if no keys
export function excessSteps(stats: LevelSessionStats, shortestPath: number): number;
```

## Lives config

```typescript
export const MAX_LIVES = 5;
export const STREAK_FOR_LIFE = 5;

export function applyStreakLifeBonus(
  lives: number,
  streak: number,
): { lives: number; streak: number };
```

Returns updated lives (capped) and streak after bonus (reset segment counter).

## State transitions

| Event | stats | lives | position | maze |
|-------|-------|-------|----------|------|
| START / NEXT_LEVEL | empty | MAX | start | new generate |
| move | +moves, +correct, log | maybe +1 on streak | target | same |
| wrong | +wrong, log, streak=0 | -1 | same | same |
| RETRY | empty | MAX | startPosition | **same** |
| won | frozen | as-is | finish | same |

## createRetryContext

```typescript
export function createRetryContext(
  context: GameMachineContext,
  message?: string,
): GameMachineContext;
```

Preserves: `level`, `sessionSeed`, `retrySalt`, `grid`, `cellLabels`, `finishPosition`, `startPosition`, `shortestPath`.

Resets: `position`, `lives`, `stats`, `lastPressedChar`, `status: 'playing'`.

## UI props

```typescript
interface TypedTrailProps {
  entries: readonly TypedEntry[];
}

interface LevelStatsPanelProps {
  stats: LevelSessionStats;
  shortestPath: number;
}
```
