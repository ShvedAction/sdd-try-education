# Architecture: Букворот

## Layers

```
┌─────────────────────────────────────┐
│  React UI (MazeView, ControlMap…)   │  ← stories, thin components
├─────────────────────────────────────┤
│  GameProvider (useMachine once)     │  ← context, no logic
├─────────────────────────────────────┤
│  gameMachine (XState v5)            │  ← transitions, guards
├─────────────────────────────────────┤
│  Pure: maze, queues, collision      │  ← unit tested
└─────────────────────────────────────┘
```

## Modules

| Path | Responsibility |
|------|----------------|
| `src/machines/gameMachine.ts` | States: playing, inputBlocked, won, lost |
| `src/lib/maze/fixtures/coreLoopMaze.ts` | Fixed 7×7 maze (spec 001) |
| `src/lib/maze/fixtures/coreLoopQueues.ts` | Initial queues, refill sequences |
| `src/lib/maze/generateMaze.ts` | Backtracker + min path validation (US-006) |
| `src/lib/maze/hasPath.ts` | BFS path + shortestPathLength |
| `src/lib/maze/deriveLevelSeed.ts` | Seed per level |
| `src/lib/maze/getMinPathLength.ts` | `12 + level * 2` |
| `src/components/MazeGeneratorPlayground/` | Storybook sandbox for generator params |
| `src/lib/keyboard/ycukenLayout.ts` | ЙЦУКЕН key positions for KeyboardMap |
| `src/lib/styles/directionTokens.ts` | Direction colors + head char helpers |
| `src/components/KeyboardMap/` | Physical keyboard highlight (change 002) |
| `src/components/LevelStartOverlay/` | Idle start prompt |
| `src/components/BootcampOverlay/` | Level 1 tutorial steps |
| `src/lib/game/applyKeyPressOutcome.ts` | Shared KEY_PRESSED outcome for machine |
| `src/lib/curriculum/` | CURRICULUM_ORDER, getUnlockedLetters, buildInitialQueues (spec 009) |
| `src/components/CurriculumBadge/` | Unlocked letters in header |
| `src/lib/maze/collision.ts` | canMove, nextPosition |
| `src/lib/game/resolveKeyPress.ts` | Key → move/bump/wrong/ignore |
| `src/lib/game/createInitialContext.ts` | START/RETRY reset |
| `src/lib/queues/shiftQueue.ts` | Low-level queue slice |
| `src/lib/queues/crossQueueRule.ts` | Cross-queue letter invariant |
| `src/lib/queues/shiftQueueWithRefill.ts` | Shift + refill with rule |
| `src/lib/queues/pickNextLetter.ts` | Next letter from pool/sequence |
| `src/lib/keyboard/mapKeyToChar.ts` | ЙЦУКЕН key → char |
| `src/components/MazeView/` | Grid, player, hints, finish |
| `src/lib/game/isAtFinish.ts` | Win condition check |
| `src/lib/game/createLevelContext.ts` | Level reset for NEXT_LEVEL |
| `src/components/LevelCompletePanel/` | Win screen UI |
| `src/components/ControlMap/` | Four direction queues UI (CSS Modules) |
| `src/components/DirectionHints/` | Overlay hints above player |
| `src/context/GameContext.tsx` | Provider + `useGame()` |
| `src/Game.tsx` | Root export for orchestrator |

## Events (machine input)

```typescript
type GameEvent =
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };
```

## Data flow (spec 001)

1. `mapKeyToChar` → `KEY_PRESSED` (playing only, no key repeat)
2. `resolveKeyPress` → match head, `canMove`
3. Move → `shiftQueueWithRefill` (cross-queue rule) + position update
4. Bump → `bumpDirection` 300ms, no life/position change
5. Wrong → `lives--`, `inputBlocked` 1s → playing or `lost`
6. On finish cell → `won` → `LevelCompletePanel` → `NEXT_LEVEL` (spec 002)

## Procedural maze

- Algorithm: `[ASSUMED]` recursive backtracker or similar on odd grid
- Post-check: BFS start→finish must exist
- Size MVP: `[ASSUMED]` 11×11 или 15×15

## Export

```typescript
export { Game } from './Game';
export type { GameProps, GameProgress } from './types';
```

## Planned: cell letters (change 004, ADR-0008)

> Не реализовано. Код после approved spec 013.

**Два генератора из `levelSeed`:**

```
hash(levelSeed, "maze", tryM)  → generateMaze
hash(levelSeed, "label", tryL) → labelMazeCells(maze, unlocked)
```

| Path (planned) | Responsibility |
|----------------|----------------|
| `src/lib/cells/labelMazeCells.ts` | Буква на **каждой** floor-клетке; INV-013 |
| `src/lib/cells/assertLabelingInvariant.ts` | Соседи каждой вершины — разные буквы |
| `src/lib/level/generateLevel.ts` | maze + label; retry label → retry maze |
| `src/lib/game/resolveCellKeyPress.ts` | char → единственный сосед / wrong |
| `gameMachine` context | `cellLabels: ReadonlyMap` (immutable на уровень) |
| `MazeView` / `SpaceGlyph` | Буквы на floor-клетках; пробел = mini-spacebar |
| `KeyboardMap` | Подсветка соседей; spacebar при соседе с пробелом |

**Deprecated после 013:** `src/lib/queues/*`, `buildInitialQueues`, `ControlMap`, `DirectionHints`, `CurriculumQueuesPanel`.

## Related ADRs

- [0001-tech-stack.md](../adr/0001-tech-stack.md)
- [0002-game-state-machine.md](../adr/0002-game-state-machine.md)
- [0003-procedural-maze-mvp.md](../adr/0003-procedural-maze-mvp.md)
- [0004-testing-strategy.md](../adr/0004-testing-strategy.md)
- [0005-styling-approach.md](../adr/0005-styling-approach.md)
- [0007-typing-curriculum.md](../adr/0007-typing-curriculum.md)
- [0008-cell-letter-movement.md](../adr/0008-cell-letter-movement.md) — accepted
