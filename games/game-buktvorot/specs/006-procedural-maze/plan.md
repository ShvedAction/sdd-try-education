# Plan: Procedural maze — US-006

**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-09  
**Статус:** approved

## Constitution check

- [x] Логика в pure functions + machine context update
- [x] Storybook: `GeneratedMaze`, `ProceduralPlaying`
- [x] Standalone, без новых npm-зависимостей
- [x] ADR-0003 уже принят; уточняем алгоритм в plan (не новый ADR)

## Technical approach

### Алгоритм (ADR-0003)

**Recursive backtracker** на клетках с нечётными индексами внутри сетки 15×15:

1. Инициализация: все `wall`
2. Carve от стартовой ячейки лабиринта (1,1)
3. Соседи через 2 клетки, случайный порядок через `createSeededRandom(seed)`
4. Старт/финиш: floor-клетки в левом-верхнем и правом-нижнем квадрантах (как ADR)
5. Post-check:
   - `hasPath(grid, start, finish)`
   - `shortestPathLength(grid, start, finish) >= options.minPathLength`
   - `minPathLength = getMinPathLength(level)` (lvl 1 → 14, lvl 2 → 16, …)
6. При fail любой проверки — retry `seed + attempt` (max 5)

### Seed strategy

```typescript
deriveLevelSeed(sessionSeed, level) => sessionSeed * 1009 + level * 9176
// RETRY salt: + retryCount
```

- `GameProvider`: `sessionSeed = props.seed ?? 42`
- Machine context: `sessionSeed`, optional `retryCount` on RETRY
- `START`: level 1, `generateMaze(deriveLevelSeed(sessionSeed, 1))`
- `NEXT_LEVEL`: level N, new maze

### Интеграция с 001/002

| Event | Maze source |
|-------|-------------|
| `START` | generate |
| `NEXT_LEVEL` | generate(level+1) |
| `RETRY` | regenerate same level, seed salt +1 |

`createLevelContext` перестаёт импортировать `CORE_LOOP_MAZE` для runtime; fixture только в тестах 001.

### UI fix

`GameScreenView` сейчас хардкодит `CORE_LOOP_MAZE` — передавать `grid` из context:

```typescript
// GameContextValue + grid: MazeGrid
<MazeView grid={grid} position={...} />
```

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/lib/maze/prng.ts` | `createSeededRandom(seed) => () => number` |
| `src/lib/maze/prng.test.ts` | Детерминизм |
| `src/lib/maze/hasPath.ts` | BFS: `hasPath`, `shortestPathLength` |
| `src/lib/maze/hasPath.test.ts` | |
| `src/lib/maze/getMinPathLength.ts` | `12 + level * 2` |
| `src/lib/maze/getMinPathLength.test.ts` | |
| `src/lib/maze/types.ts` | + `GeneratedMaze`, `MazeGenerationResult` |
| `src/lib/maze/deriveLevelSeed.ts` | seed per level |
| `src/lib/maze/deriveLevelSeed.test.ts` | |
| `src/lib/maze/generateMaze.test.ts` | 100 seeds pass; determinism; start≠finish |

### Modified files

| Path | Change |
|------|--------|
| `src/lib/maze/generateMaze.ts` | Backtracker + validation + retries |
| `src/lib/maze/fixtures/coreLoopMaze.test.ts` | import `hasPath` from lib |
| `src/lib/game/createLevelContext.ts` | `generateMazeForLevel(sessionSeed, level, retrySalt?)` |
| `src/machines/gameMachine.ts` | `sessionSeed` in context; RETRY with salt |
| `src/context/GameContext.tsx` | pass `seed` prop → machine input / initial event |
| `src/types.ts` | `grid` in `GameContextValue` |
| `src/components/GameScreen/GameScreenView.tsx` | `grid` prop, not fixture |
| `src/components/MazeView/MazeView.stories.tsx` | `GeneratedMaze` |
| `src/components/GameScreen/GameScreen.stories.tsx` | `ProceduralPlaying` |
| `docs/sdd/architecture.md` | procedural flow, seed |
| `docs/adr/0003-procedural-maze-mvp.md` | close open: algorithm + size 15 |

### Unchanged

| Path | Note |
|------|------|
| `coreLoopMaze.ts` | Fixture for 001 unit tests |
| `resolveKeyPress`, queues | Grid-agnostic |

## Data model

См. [data-model.md](./data-model.md)

## XState changes

**Context additions:**

```typescript
sessionSeed: number;
retrySalt: number;  // 0 default; ++ on RETRY
```

**`createLevelContext(level, status, message, sessionSeed, retrySalt)`**  
→ calls `generateMaze(deriveLevelSeed(sessionSeed, level) + retrySalt)`

**RETRY assign:** `retrySalt: context.retrySalt + 1` (same level) или reset level 1 + retrySalt 0 — **по spec ASSUMED**: same level, salt+1

Wait - spec 002 said RETRY resets level to 1. Let me check spec 006 EDGE-003: "RETRY regen same level" - conflict!

002 data-model: RETRY after lost → level = 1
006 EDGE-003: RETRY regen - I wrote same level with salt

For lost RETRY in 002: full reset level 1. So RETRY = createInitialContext = level 1, new maze for level 1 with retrySalt increment or fresh deriveLevelSeed(sessionSeed, 1) - same level 1 always on RETRY from lost.

Actually on RETRY from lost we go to level 1 per 002. Regen maze for level 1 - could use retrySalt to vary maze on repeated retries.

Plan: **RETRY** → `level=1`, `retrySalt++`, regen maze.

**NEXT_LEVEL** → `retrySalt=0`, level+1, regen.

## Storybook

| Story | Data |
|-------|------|
| `MazeView.GeneratedMaze` | `generateMaze(12345)` |
| `GameScreen.ProceduralPlaying` | mock context with generated grid |

## ADR triggers

| Decision | ADR |
|----------|-----|
| Backtracker + 15×15 | Update ADR-0003 (не новый) |
| mulberry32 PRNG | В plan, без ADR |

## Implementation order

1. `prng`, `hasPath`, `deriveLevelSeed` + tests
2. `generateMaze` + 100-seed test
3. `createLevelContext` integration
4. Machine `sessionSeed`, RETRY salt
5. `GameContext` + `GameScreenView` grid prop
6. Stories
7. ADR-0003 + architecture sync

## Risks

| Risk | Mitigation |
|------|------------|
| 15×15 слишком крупно на mobile | Пока desktop focus; resize через CSS |
| Генерация >16ms | 15×15 backtracker fast; profile if needed |
| Непроходимый / слишком короткий путь | BFS + `minPathLength` + retry loop |

## Handoff

Approved → **sdd-tasks** → implement
