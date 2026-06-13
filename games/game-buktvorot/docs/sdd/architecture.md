# Architecture: Букворот

## Layers

```
┌─────────────────────────────────────┐
│  React UI (MazeView, KeyboardMap…)  │  ← stories, thin components
├─────────────────────────────────────┤
│  GameProvider (useMachine once)     │  ← context, no logic
├─────────────────────────────────────┤
│  gameMachine (XState v5)            │  ← transitions, guards
├─────────────────────────────────────┤
│  Pure: maze, cells, curriculum      │  ← unit tested
└─────────────────────────────────────┘
```

## Modules

| Path | Responsibility |
|------|----------------|
| `src/machines/gameMachine.ts` | States: idle, playing, inputBlocked, won, lost |
| `src/lib/maze/fixtures/coreLoopMaze.ts` | Fixed 7×7 maze (machine tests) |
| `src/lib/maze/fixtures/coreLoopLabels.ts` | INV-013 labels for fixture maze |
| `src/lib/maze/generateMaze.ts` | Backtracker + min path validation |
| `src/lib/maze/hasPath.ts` | BFS path + shortestPathLength |
| `src/lib/maze/deriveLevelSeed.ts` | Seed per level |
| `src/lib/maze/getMinPathLength.ts` | `12 + level * 2` |
| `src/lib/level/generateLevel.ts` | maze + label; retry label → retry maze |
| `src/lib/maze/mazeLevelConfig.ts` | Grid size, cell px, viewport (tunable) |
| `src/lib/maze/getMazeGridSize.ts` | Level → maze side |
| `src/lib/maze/computeCameraOffset.ts` | Camera pan |
| `src/lib/maze/computeFinishIndicator.ts` | Finish edge arrow |
| `src/components/MazeViewport/` | Viewport + camera + indicator |
| `src/components/FinishEdgeIndicator/` | Chevron at viewport edge |
| `src/lib/cells/labelMazeCells.ts` | Буква на каждой floor-клетке; INV-013 |
| `src/lib/cells/assertLabelingInvariant.ts` | Соседи каждой клетки — разные буквы |
| `src/lib/cells/getNeighborLetters.ts` | Буквы соседей для UI |
| `src/lib/cells/cellKey.ts` | `toCellKey` / `fromCellKey` |
| `src/lib/cells/getFloorCells.ts` | Все floor-клетки сетки |
| `src/lib/cells/getFloorNeighbors.ts` | Ортогональные соседи floor |
| `src/lib/cells/hashLevelSeed.ts` | Детерминированный seed domain/try |
| `src/lib/game/resolveCellKeyPress.ts` | char → единственный сосед / wrong |
| `src/lib/game/applyKeyPressOutcome.ts` | Shared KEY_PRESSED outcome for machine |
| `src/lib/game/createInitialContext.ts` | idle START / RETRY reset |
| `src/lib/game/createLevelContext.ts` | Level reset for NEXT_LEVEL |
| `src/lib/game/createRetryContext.ts` | Same-maze retry after lost |
| `src/lib/game/livesConfig.ts` | MAX_LIVES, streak restore |
| `src/lib/stats/` | LevelSessionStats, recordKeyPress, computeTypingSpeed, wpmConfig |
| `src/components/TypedTrail/` | In-game typed symbol trail |
| `src/components/TypingSpeedIndicator/` | Rolling CPM during play |
| `src/components/SpeedSparkline/` | Win-screen speed chart |
| `src/components/LevelStatsPanel/` | Win screen stats |
| `src/lib/game/formatKeyFeedback.ts` | «шаг» / wrong messages |
| `src/lib/locale/` | LocaleBundle, RU curriculum + lexicon |
| `src/lib/vocabulary/` | pickPathLetterPlan, filterByPool |
| `src/lib/level/embedSegmentsOnPath.ts` | Fixed segment letters on shortest path |
| `src/lib/maze/hasPath.ts` | + `shortestPathCells` |
| `src/lib/curriculum/` | re-export + `getUnlockedLetters(level, locale?)` |
| `src/lib/keyboard/ycukenLayout.ts` | ЙЦУКЕН key positions; Space → `' '` |
| `src/lib/keyboard/mapKeyToChar.ts` | Key → char |
| `src/components/MazeView/` | Grid, player, cell letters, finish |
| `src/components/SpaceGlyph/` | Mini-spacebar glyph for пробел |
| `src/components/KeyboardMap/` | Подсветка соседних букв + spacebar |
| `src/components/LevelStartOverlay/` | Idle start prompt |
| `src/components/BootcampOverlay/` | Level 1 tutorial (вкл. пробел) |
| `src/components/CurriculumBadge/` | Unlocked letters in header |
| `src/components/LevelCompletePanel/` | Win screen UI |
| `src/components/LabelingPlayground/` | Dev: generate + INV-013 status |
| `src/components/MazeGeneratorPlayground/` | Storybook sandbox for generator |
| `src/context/GameContext.tsx` | Provider + `useGame()`; neighbor highlights |
| `src/Game.tsx` | Root export for orchestrator |

**Legacy (не в runtime path, spec 001):** `src/lib/queues/*`, `buildInitialQueues`, `resolveKeyPress`, `ControlMap`, `DirectionHints`, `CurriculumQueuesPanel`.

## Events (machine input)

```typescript
type GameEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };
```

## Data flow (spec 013)

1. `generateLevel(level, sessionSeed, retrySalt)` → maze + `cellLabels` (immutable на уровень)
2. `mapKeyToChar` → `KEY_PRESSED` (playing / idle; no key repeat)
3. `resolveCellKeyPress` → единственный сосед с буквой → move; иначе wrong
4. Move → position update; на finish → `won`
5. Wrong → `lives--`, `inputBlocked` 1s → playing or `lost`
6. `won` → `LevelCompletePanel` → `NEXT_LEVEL`

## Level generation (ADR-0008)

```
levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt
mazeSeed  = hashLevelSeed(levelSeed, 'maze', tryM)
labelSeed = hashLevelSeed(levelSeed, 'label', tryL)
```

`labelMazeCells` — greedy shuffle с блокировкой «соседей соседа»; до 64 попыток на seed. При провале — retry в `generateLevel`.

## Procedural maze

- Algorithm: recursive backtracker on odd grid
- Post-check: BFS start→finish must exist
- Size MVP: 15×15 (level-scaled)

## Export

```typescript
export { Game } from './Game';
export type { GameProps, GameProgress } from './types';
```

## Related ADRs

- [0001-tech-stack.md](../adr/0001-tech-stack.md)
- [0002-game-state-machine.md](../adr/0002-game-state-machine.md)
- [0003-procedural-maze-mvp.md](../adr/0003-procedural-maze-mvp.md)
- [0004-testing-strategy.md](../adr/0004-testing-strategy.md)
- [0005-styling-approach.md](../adr/0005-styling-approach.md)
- [0007-typing-curriculum.md](../adr/0007-typing-curriculum.md)
- [0008-cell-letter-movement.md](../adr/0008-cell-letter-movement.md) — accepted, implemented
